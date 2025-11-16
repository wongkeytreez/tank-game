var returnstringforrecivemessage;

function recivemesage(type) {
  socket.on(1, (data) => {
    if (data.type == type) {
      returnstringforrecivemessage = null;
      returnstringforrecivemessage = data.data1;
    }
  });

  return returnstringforrecivemessage;
}
function sendmessage(type, data) {
  socket.emit(type, data);
}
