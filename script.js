// 1. ป้องกันการ Pinch Zoom (ใช้นิ้วถ่างขยาย) บน iOS Safari
document.addEventListener('gesturestart', function (e) {
    e.preventDefault();
});
document.addEventListener('gesturechange', function (e) {
    e.preventDefault();
});
document.addEventListener('gestureend', function (e) {
    e.preventDefault();
});

// 2. (เผื่อไว้) ป้องกันการกด Ctrl + Scroll บน Desktop และ Pinch บนบาง Browser
document.addEventListener('wheel', function (e) {
    if (e.ctrlKey) {
        e.preventDefault();
    }
}, {
    passive: false
});

// 3. ป้องกันการกด Double Tap เพื่อซูม (แบบ JS)
var lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    var now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);