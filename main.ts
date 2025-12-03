input.onButtonPressed(Button.A, function () {
    radio.sendString("baaaaaa :)")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
radio.setGroup(1)
