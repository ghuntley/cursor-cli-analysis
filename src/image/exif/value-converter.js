import { parseExifDate } from '../../../utils/date-parser.js';
import { GPSIFD, SubIFD } from '../../../constants/exif.js';

const geoCoordinateTypes = [{
  section: GPSIFD,
  type: 2,
  name: "GPSLatitude",
  refType: 1,
  refName: "GPSLatitudeRef",
  posVal: "N"
}, {
  section: GPSIFD,
  type: 4,
  name: "GPSLongitude",
  refType: 3,
  refName: "GPSLongitudeRef",
  posVal: "E"
}];

const dateTypes = [{
  section: SubIFD,
  type: 306,
  name: "ModifyDate"
}, {
  section: SubIFD,
  type: 36867,
  name: "DateTimeOriginal"
}, {
  section: SubIFD,
  type: 36868,
  name: "CreateDate"
}, {
  section: SubIFD,
  type: 306,
  name: "ModifyDate"
}];

export const ValueConverter = {
  castDegreeValues: function (getValue, setValue) {
    geoCoordinateTypes.forEach(function (type) {
      const value = getValue(type);
      if (value) {
        const ref = getValue({
          section: type.section,
          type: type.refType,
          name: type.refName
        });
        const sign = ref === type.posVal ? 1 : -1;
        const degrees = (value[0] + value[1] / 60 + value[2] / 3600) * sign;
        setValue(type, degrees);
      }
    });
  },
  
  castDateValues: function (getValue, setValue) {
    dateTypes.forEach(function (type) {
      const value = getValue(type);
      if (value) {
        const parsedDate = parseExifDate(value);
        if (typeof parsedDate !== "undefined") {
          setValue(type, parsedDate);
        }
      }
    });
  },
  
  simplifyValue: function (value, format) {
    if (Array.isArray(value)) {
      value = value.map(function (item) {
        if (format === 10 || format === 5) {
          return item[0] / item[1];
        }
        return item;
      });
      if (value.length === 1) {
        value = value[0];
      }
    }
    return value;
  }
};
