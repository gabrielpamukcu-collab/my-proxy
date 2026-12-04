const express = require('express');
const http = require('http');
const path = require('path');
const { uvPath } = require('@titaniumnetwork-dev/ultraviolet');
const { epoxyPath } = require('@mercuryworkshop/epoxy-transport');
const { baremuxPath } = require('@mercuryworkshop/bare-mux/node');
const wisp = require('wisp-server-node');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.setHeader('Service-Worker-Allowed', '/');
  next();
});

app.use(express.static(__dirname));
app.use('/uv/', express.static(uvPath));
app.use('/epoxy/', express.static(epoxyPath));
app.use('/baremux/', express.static(baremuxPath));

server.on('upgrade', (req, socket, head) => {
  if (req.url.endsWith('/wisp/')) {
    wisp.routeRequest(req, socket, head);
  } else {
    socket.end();
  }
});

server.listen(PORT, () => {
  console.log(`Upgraded proxy running on port ${PORT}`);
});
