var Hh = he((SSt, yYe) => {
  var Gr = wn("node:diagnostics_channel");
  var O0e = wn("node:util");
  var G2 = O0e.debuglog("undici");
  var gie = O0e.debuglog("fetch");
  var wde = O0e.debuglog("websocket");
  var lUn = {
    beforeConnect: Gr.channel("undici:client:beforeConnect"),
    connected: Gr.channel("undici:client:connected"),
    connectError: Gr.channel("undici:client:connectError"),
    sendHeaders: Gr.channel("undici:client:sendHeaders"),
    create: Gr.channel("undici:request:create"),
    bodySent: Gr.channel("undici:request:bodySent"),
    headers: Gr.channel("undici:request:headers"),
    trailers: Gr.channel("undici:request:trailers"),
    error: Gr.channel("undici:request:error"),
    open: Gr.channel("undici:websocket:open"),
    close: Gr.channel("undici:websocket:close"),
    socketError: Gr.channel("undici:websocket:socket_error"),
    ping: Gr.channel("undici:websocket:ping"),
    pong: Gr.channel("undici:websocket:pong")
  };
  var gYe = false;
  function hYe(e = G2) {
    if (gYe) {
      return;
    }
    gYe = true;
    Gr.subscribe("undici:client:beforeConnect", n => {
      let {
        connectParams: {
          version: t,
          protocol: a,
          port: r,
          host: o
        }
      } = n;
      e("connecting to %s%s using %s%s", o, r ? `:${r}` : "", a, t);
    });
    Gr.subscribe("undici:client:connected", n => {
      let {
        connectParams: {
          version: t,
          protocol: a,
          port: r,
          host: o
        }
      } = n;
      e("connected to %s%s using %s%s", o, r ? `:${r}` : "", a, t);
    });
    Gr.subscribe("undici:client:connectError", n => {
      let {
        connectParams: {
          version: t,
          protocol: a,
          port: r,
          host: o
        },
        error: c
      } = n;
      e("connection to %s%s using %s%s errored - %s", o, r ? `:${r}` : "", a, t, c.message);
    });
    Gr.subscribe("undici:client:sendHeaders", n => {
      let {
        request: {
          method: t,
          path: a,
          origin: r
        }
      } = n;
      e("sending request to %s %s/%s", t, r, a);
    });
  }
  var bYe = false;
  function pUn(e = G2) {
    if (bYe) {
      return;
    }
    bYe = true;
    Gr.subscribe("undici:request:headers", n => {
      let {
        request: {
          method: t,
          path: a,
          origin: r
        },
        response: {
          statusCode: o
        }
      } = n;
      e("received response to %s %s/%s - HTTP %d", t, r, a, o);
    });
    Gr.subscribe("undici:request:trailers", n => {
      let {
        request: {
          method: t,
          path: a,
          origin: r
        }
      } = n;
      e("trailers received from %s %s/%s", t, r, a);
    });
    Gr.subscribe("undici:request:error", n => {
      let {
        request: {
          method: t,
          path: a,
          origin: r
        },
        error: o
      } = n;
      e("request to %s %s/%s errored - %s", t, r, a, o.message);
    });
  }
  var fYe = false;
  function mUn(e = wde) {
    if (fYe) {
      return;
    }
    fYe = true;
    Gr.subscribe("undici:websocket:open", n => {
      let {
        address: {
          address: t,
          port: a
        }
      } = n;
      e("connection opened %s%s", t, a ? `:${a}` : "");
    });
    Gr.subscribe("undici:websocket:close", n => {
      let {
        websocket: t,
        code: a,
        reason: r
      } = n;
      e("closed connection to %s - %s %s", t.url, a, r);
    });
    Gr.subscribe("undici:websocket:socket_error", n => {
      e("connection errored - %s", n.message);
    });
    Gr.subscribe("undici:websocket:ping", n => {
      e("ping received");
    });
    Gr.subscribe("undici:websocket:pong", n => {
      e("pong received");
    });
  }
  if (G2.enabled || gie.enabled) {
    hYe(gie.enabled ? gie : G2);
    pUn(gie.enabled ? gie : G2);
  }
  if (wde.enabled) {
    hYe(G2.enabled ? G2 : wde);
    mUn(wde);
  }
  yYe.exports = {
    channels: lUn
  };
});
