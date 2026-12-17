input.onButtonPressed(Button.A, function () {
    if (Throttle < 60) {
        Throttle += -5
    } else {
        Throttle += -1
    }
})
input.onButtonPressed(Button.AB, function () {
    if (Arm == 0) {
        Arm = 1
    } else {
        Arm = 0
    }
    Throttle = 0
})
input.onButtonPressed(Button.B, function () {
    if (Throttle < 60) {
        Throttle += 5
    } else {
        Throttle += 1
    }
})
function millisRoundPassed () {
    if (ReloadMillis + 500 < control.millis()) {
        return true
    } else {
        return false
    }
}
input.onGesture(Gesture.Shake, function () {
    Throttle = 0
    Arm = 0
})
radio.onReceivedValue(function (name, value) {
    if (name == "B") {
        Battery = value
    }
})
input.onGesture(Gesture.ScreenDown, function () {
    Throttle = 0
    Arm = 0
})
let BatteryClicked = 0
let ThrottleClicked = 0
let Roll = 0
let Pitch = 0
let Arm = 0
let Throttle = 0
let Battery = 0
let ReloadMillis = 0
let Yaw = 0
let radioGroup = 7
radio.setGroup(radioGroup)
basic.showNumber(radioGroup)
ReloadMillis = control.millis()
Battery = -1
basic.forever(function () {
    Pitch = Math.constrain(input.rotation(Rotation.Pitch), -45, 45)
    Roll = Math.constrain(input.rotation(Rotation.Roll), -45, 45)
    basic.clearScreen()
    if (Arm == 1) {
        led.plot(0, 0)
    }
    if (Throttle <= 100) {
        led.plot(0, Math.map(Throttle, 0, 100, 4, 1))
        ThrottleClicked = 0
        ReloadMillis = -1
    } else {
        if (millisRoundPassed()) {
            if (ThrottleClicked == 0) {
                ThrottleClicked = 1
                led.plot(0, 1)
                led.plot(0, 2)
                led.plot(0, 3)
                led.plot(0, 4)
            } else {
                ThrottleClicked = 0
            }
        }
    }
    led.plot(Math.map(Roll, -45, 45, 1, 3), Math.map(Pitch, -45, 45, 1, 3))
    pins.digitalWritePin(DigitalPin.P1, 0)
    Yaw = 0
    if (pins.digitalReadPin(DigitalPin.P0) > 500) {
        Yaw += -30
    }
    if (pins.digitalReadPin(DigitalPin.P2) > 500) {
        Yaw += 30
    }
    switch (Yaw) {
        case 30: led.plot(3, 0)
        case -30: led.plot(1, 0)
        default: led.plot(2, 0)
    }
if (Battery == -1) {
        if (BatteryClicked == 0) {
            BatteryClicked = 1
            led.plot(4, 0)
            led.plot(4, 1)
            led.plot(4, 2)
            led.plot(4, 3)
            led.plot(4, 4)
        } else {
            BatteryClicked = 0
        }
    } else {
        if (Battery > 4050) {
            led.plot(4, 0)
        } else if (Battery > 3900) {
            led.plot(4, 1)
        } else if (Battery > 3750) {
            led.plot(4, 2)
        } else if (Battery > 3600) {
            led.plot(4, 3)
        } else {
            led.plot(4, 4)
        }
    }
    if (millisRoundPassed()) {
        ReloadMillis = control.millis()
    }
    radio.sendValue("P", Pitch)
    radio.sendValue("A", Arm)
    radio.sendValue("R", Roll)
    radio.sendValue("T", Throttle)
    radio.sendValue("Y", Yaw)
})
