import { getMarkerParser } from '../../../utils/jpeg-parser.js';
import { IFDParser } from '../../../utils/ifd-parser.js';
import { ValueConverter } from './value-converter.js';
import { TagNames } from './tag-names.js';

class ExifData {
  constructor(startMarker, tags, imageSize, thumbnailOffset, thumbnailLength, thumbnailType, app1Offset) {
    this.startMarker = startMarker;
    this.tags = tags;
    this.imageSize = imageSize;
    this.thumbnailOffset = thumbnailOffset;
    this.thumbnailLength = thumbnailLength;
    this.thumbnailType = thumbnailType;
    this.app1Offset = app1Offset;
  }

  hasThumbnail(mimeType) {
    if (!this.thumbnailOffset || !this.thumbnailLength) {
      return false;
    }
    if (typeof mimeType !== "string") {
      return true;
    }
    if (mimeType.toLowerCase().trim() === "image/jpeg") {
      return this.thumbnailType === 6;
    }
    if (mimeType.toLowerCase().trim() === "image/tiff") {
      return this.thumbnailType === 1;
    }
    return false;
  }

  getThumbnailOffset() {
    return this.app1Offset + 6 + this.thumbnailOffset;
  }

  getThumbnailLength() {
    return this.thumbnailLength;
  }

  getThumbnailBuffer() {
    return this._getThumbnailStream().nextBuffer(this.thumbnailLength);
  }

  _getThumbnailStream() {
    return this.startMarker.openWithOffset(this.getThumbnailOffset());
  }

  getImageSize() {
    return this.imageSize;
  }

  getThumbnailSize() {
    const stream = this._getThumbnailStream();
    let size;
    getMarkerParser().parseSections(stream, function (marker, section) {
      if (getMarkerParser().getSectionName(marker).name === "SOF") {
        size = getMarkerParser().getSizeFromSOFSection(section);
      }
    });
    return size;
  }
}

export class ExifParser {
  constructor(stream) {
    this.stream = stream;
    this.flags = {
      readBinaryTags: false,
      resolveTagNames: true,
      simplifyValues: true,
      imageSize: true,
      hidePointers: true,
      returnTags: true
    };
  }

  enableBinaryFields(enable) {
    this.flags.readBinaryTags = !!enable;
    return this;
  }

  enablePointers(enable) {
    this.flags.hidePointers = !enable;
    return this;
  }

  enableTagNames(enable) {
    this.flags.resolveTagNames = !!enable;
    return this;
  }

  enableImageSize(enable) {
    this.flags.imageSize = !!enable;
    return this;
  }

  enableReturnTags(enable) {
    this.flags.returnTags = !!enable;
    return this;
  }

  enableSimpleValues(enable) {
    this.flags.simplifyValues = !!enable;
    return this;
  }

  parse() {
    const startMarker = this.stream.mark();
    const stream = startMarker.openWithOffset(0);
    const flags = this.flags;
    let tags;
    let imageSize;
    let thumbnailOffset;
    let thumbnailLength;
    let thumbnailType;
    let app1Offset;
    let tagNames;
    let getValue;
    let setValue;

    if (flags.resolveTagNames) {
      tagNames = TagNames;
    }

    if (flags.resolveTagNames) {
      tags = {};
      getValue = function (tagSpec) {
        return tags[tagSpec.name];
      };
      setValue = function (tagSpec, value) {
        tags[tagSpec.name] = value;
      };
    } else {
      tags = [];
      getValue = function (tagSpec) {
        let index;
        for (index = 0; index < tags.length; ++index) {
          if (tags[index].type === tagSpec.type && tags[index].section === tagSpec.section) {
            return tags.value;
          }
        }
      };
      setValue = function (tagSpec, value) {
        let index;
        for (index = 0; index < tags.length; ++index) {
          if (tags[index].type === tagSpec.type && tags[index].section === tagSpec.section) {
            tags.value = value;
            return;
          }
        }
      };
    }

    getMarkerParser().parseSections(stream, function (marker, section) {
      let result;
      const offset = section.offsetFrom(startMarker);
      
      if (marker === 225) {
        result = IFDParser.parseTags(section, function (sectionName, type, value, format) {
          if (!flags.readBinaryTags && format === 7) {
            return;
          }
          
          if (type === 513) {
            thumbnailOffset = value[0];
            if (flags.hidePointers) {
              return;
            }
          } else if (type === 514) {
            thumbnailLength = value[0];
            if (flags.hidePointers) {
              return;
            }
          } else if (type === 259) {
            thumbnailType = value[0];
            if (flags.hidePointers) {
              return;
            }
          }
          
          if (!flags.returnTags) {
            return;
          }
          
          if (flags.simplifyValues) {
            value = ValueConverter.simplifyValue(value, format);
          }
          
          if (flags.resolveTagNames) {
            const nameMap = sectionName === IFDParser.GPSIFD ? tagNames.gps : tagNames.exif;
            let tagName = nameMap[type];
            if (!tagName) {
              tagName = tagNames.exif[type];
            }
            if (!tags.hasOwnProperty(tagName)) {
              tags[tagName] = value;
            }
          } else {
            tags.push({
              section: sectionName,
              type: type,
              value: value
            });
          }
        });
        
        if (result) {
          app1Offset = offset;
        }
      } else if (flags.imageSize && getMarkerParser().getSectionName(marker).name === "SOF") {
        imageSize = getMarkerParser().getSizeFromSOFSection(section);
      }
    });

    if (flags.simplifyValues) {
      ValueConverter.castDegreeValues(getValue, setValue);
      ValueConverter.castDateValues(getValue, setValue);
    }

    return new ExifData(startMarker, tags, imageSize, thumbnailOffset, thumbnailLength, thumbnailType, app1Offset);
  }
}
