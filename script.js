/**
 * HIỆU ỨNG THÔNG BÁO (NOTIFICATIONS & FINAL MESSAGE)
 */

const messages = ["Nhớ nhớ nhớ em!"];
const notificationCount = 100; // Tổng số thông báo sẽ hiện ra
let createdNotifications = 0;

/**
 * Tạo ra các thông báo ngẫu nhiên trên màn hình
 */
function generateRandomNotifications() {
    for (let i = 0; i < notificationCount; i++) {
        setTimeout(() => {
            const notificationEl = document.createElement('div');
            notificationEl.className = 'notification';
            
            // Chọn ngẫu nhiên tin nhắn từ mảng messages
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];
            
            // Tạo nội dung HTML cho thông báo (có nút thu nhỏ và tiêu đề)
            notificationEl.innerHTML = `
                <div class="notification-header">
                    <button class="minimize-btn" onclick="minimizeNotification(this)">–</button>
                    <span>Tràn ngập bộ</span>
                </div>
                <p>${randomMsg}</p>
            `;

            // Tính toán vị trí ngẫu nhiên trên màn hình
            const randomX = Math.random() * (window.innerWidth - 240);
            const randomY = Math.random() * (window.innerHeight - 160);

            notificationEl.style.left = randomX + 'px';
            notificationEl.style.top = randomY + 'px';

            document.body.appendChild(notificationEl);
            createdNotifications++;

            // Nếu đã hiện đủ 100 thông báo thì hiện thông điệp cuối cùng
            if (createdNotifications === notificationCount) {
                showFinalMessage();
            }
        }, i * 200); // Mỗi thông báo hiện cách nhau 200ms
    }
}

/**
 * Hàm để đóng/ẩn thông báo khi nhấn nút
 */
function minimizeNotification(button) {
    const notification = button.closest('.notification');
    notification.style.display = 'none';
}

/**
 * Hiển thị màn hình kết thúc
 */
function showFinalMessage() {
    const finalMsgEl = document.getElementById('finalMessage');
    finalMsgEl.style.display = 'block';

    // Gọi hàm vẽ (có thể là vẽ tim trên canvas từ các phần trước)
    drawOnCanvas();

    // Hiện thêm nút phụ sau 2 giây
    setTimeout(() => {
        const extraBtn = document.getElementById('extraButton');
        extraBtn.style.display = 'inline-block';
    }, 2000);
}

// Thêm thông tin tác giả khi trang tải xong
// document.addEventListener('DOMContentLoaded', function() {
//     const authorLink = document.createElement('a');
//     authorLink.textContent = 'Design by Panbap';
//     document.body.appendChild(authorLink);
// });
function redirectToNewPage() {
 window.location.href = "https://panbap.github.io/heart02/";

}

const elts = {
    text1: document.getElementById("text1"),
    text2: document.getElementById("text2"),
};

const texts = ["Nhấn", "vào", "Trái", "Tim", "❤️"];

const morphTime = 1;
const cooldownTime = 0.25;

let textIndex = texts.length - 1;
let time = new Date();
let morph = 0;
let cooldown = cooldownTime;

elts.text1.textContent = texts[textIndex % texts.length];
elts.text2.textContent = texts[(textIndex + 1) % texts.length];

/**
 * HIỆU ỨNG CHUYỂN CHỮ (TEXT MORPHING)
 * Đoạn code này điều khiển việc thay đổi giữa các chuỗi văn bản bằng CSS Filter.
 */

function doMorph() {
    morph -= cooldown;
    cooldown = 0;

    let fraction = morph / morphTime;

    if (fraction > 1) {
        cooldown = cooldownTime;
        fraction = 1;
    }

    setMorph(fraction);
}

/**
 * Thiết lập các thuộc tính CSS (Blur và Opacity) để tạo hiệu ứng chuyển đổi
 * @param {number} fraction - Tỷ lệ hoàn thành tiến trình (0 đến 1)
 */
function setMorph(fraction) {
    // text2 mờ dần vào (fade in)
    elts.text2.style.filter = `blur(${Math.min(8 / fraction - 8, 100)}px)`;
    elts.text2.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;

    // Nghịch đảo fraction để xử lý cho text1
    fraction = 1 - fraction;

    // text1 mờ dần đi (fade out)
    elts.text1.style.filter = `blur(${Math.min(8 / fraction - 8, 100)}px)`;
    elts.text1.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;

    // Cập nhật nội dung văn bản từ mảng 'texts'
    elts.text1.textContent = texts[textIndex % texts.length];
    elts.text2.textContent = texts[(textIndex + 1) % texts.length];
}

/**
 * Trạng thái nghỉ giữa các lần chuyển chữ
 */
function doCooldown() {
    morph = 0;
    elts.text2.style.filter = '';
    elts.text2.style.opacity = '100%';

    elts.text1.style.filter = '';
    elts.text1.style.opacity = '0%';
}

/**
 * Vòng lặp hoạt ảnh chính (Animation Loop)
 */
function animate() {
    requestAnimationFrame(animate);

    let newTime = new Date();
    let isDeltaPositive = cooldown > 0;
    let deltaTime = (newTime - time) / 1000; // Đổi sang giây
    
    time = newTime;
    cooldown -= deltaTime;

    if (cooldown <= 0) {
        if (isDeltaPositive) textIndex++;
        doMorph();
    } else {
        doCooldown();
    }
}
animate();

/*
 * Settings
 */

var settings = {
    particles: {
        length: 500, // maximum amount of particles

        duration: 2, // particle duration in sec

        velocity: 100, // particle velocity in pixels/sec

        effect: -0.75, // play with this for a nice effect

        size: 30, // particle size in pixels
    },
};

/*
 * RequestAnimationFrame polyfill by Erik Möller
 */

(function () {
    var b = 0;
    var c = ["ms", "moz", "webkit", "o"];
    for (var a = 0; a < c.length && !window.requestAnimationFrame; ++a) {
        window.requestAnimationFrame = window[c[a] + "RequestAnimationFrame"];
        window.cancelAnimationFrame =
            window[c[a] + "CancelAnimationFrame"] ||
            window[c[a] + "CancelRequestAnimationFrame"];
    }
    if (!window.requestAnimationFrame) {
        window.requestAnimationFrame = function (h, e) {
            var d = new Date().getTime();
            var f = Math.max(0, 16 - (d - b));
            var g = window.setTimeout(function () {
                h(d + f);
            }, f);
            b = d + f;
            return g;
        };
    }
    if (!window.cancelAnimationFrame) {
        window.cancelAnimationFrame = function (d) {
            clearTimeout(d);
        };
    }
})();

/*
        
         * Point class
        
         */
/**
 * Lớp Point: Đại diện cho một điểm hoặc vector trong không gian 2D
 */
var Point = (function() {
    /**
     * Khởi tạo một điểm mới
     * @param {number} x - Tọa độ X (mặc định là 0)
     * @param {number} y - Tọa độ Y (mặc định là 0)
     */
    function Point(x, y) {
        this.x = (typeof x !== 'undefined') ? x : 0;
        this.y = (typeof y !== 'undefined') ? y : 0;
    }

    /**
     * Tạo một bản sao độc lập của điểm hiện tại
     */
    Point.prototype.clone = function() {
        return new Point(this.x, this.y);
    };

    /**
     * Hàm đa năng:
     * 1. Nếu không truyền tham số: Trả về độ dài (magnitude) của vector.
     * 2. Nếu có tham số: Thay đổi độ dài của vector thành giá trị mong muốn.
     */
    Point.prototype.length = function(newLength) {
        if (typeof newLength === 'undefined') {
            // Tính độ dài vector: căn bậc hai của (x^2 + y^2)
            return Math.sqrt(this.x * this.x + this.y * this.y);
        }
        
        // Nếu có tham số, chuẩn hóa vector và nhân với độ dài mới
        this.normalize();
        this.x *= newLength;
        this.y *= newLength;
        return this;
    };

    /**
     * Chuẩn hóa vector (đưa độ dài về 1 nhưng giữ nguyên hướng)
     */
    Point.prototype.normalize = function() {
        var len = this.length();
        if (len !== 0) {
            this.x /= len;
            this.y /= len;
        }
        return this;
    };

    return Point;
}());
/*
        
         * Particle class
        
         */

/**
 * Lớp khởi tạo và quản lý các hạt (Particle) 
 * Thường dùng cho các hiệu ứng Canvas như pháo hoa, tim bay...
 */
var Particle = (function() {
    function Particle() {
        this.position = new Point();     // Vị trí hiện tại
        this.velocity = new Point();     // Vận tốc (tốc độ di chuyển)
        this.acceleration = new Point(); // Gia tốc (lực đẩy/hút)
        this.age = 0;                    // Tuổi thọ hiện tại của hạt
    }

    /**
     * Khởi tạo các giá trị ban đầu cho hạt
     */
    Particle.prototype.initialize = function(x, y, dx, dy) {
        this.position.x = x;
        this.position.y = y;
        this.velocity.x = dx;
        this.velocity.y = dy;
        
        // Gia tốc dựa trên vận tốc nhân với hệ số cấu hình (thường là để tạo hiệu ứng chậm dần)
        this.acceleration.x = dx * settings.effect.duration;
        this.acceleration.y = dy * settings.effect.duration;
        this.age = 0;
    };

    /**
     * Cập nhật trạng thái của hạt sau mỗi frame (khung hình)
     */
    Particle.prototype.update = function(deltaTime) {
        // Cập nhật vị trí dựa trên vận tốc
        this.position.x += this.velocity.x * deltaTime;
        this.position.y += this.velocity.y * deltaTime;
        
        // Cập nhật vận tốc dựa trên gia tốc
        this.velocity.x += this.acceleration.x * deltaTime;
        this.velocity.y += this.acceleration.y * deltaTime;
        
        // Tăng tuổi thọ của hạt theo thời gian trôi qua
        this.age += deltaTime;
    };

    /**
     * Vẽ hạt lên Canvas
     */
    Particle.prototype.draw = function(context, image) {
        // Hàm tính toán độ mượt của việc thu nhỏ/phóng to (Ease out cubic)
        function ease(t) {
            return (--t) * t * t + 1;
        }

        // Tính toán kích thước hạt dựa trên tuổi thọ và cấu hình
        var size = image.width * ease(this.age / settings.effect.duration);
        
        // Thiết lập độ trong suốt (càng già càng mờ dần)
        context.globalAlpha = 1 - this.age / settings.effect.duration;
        
        // Vẽ hình ảnh lên canvas tại vị trí trung tâm của hạt
        context.drawImage(
            image, 
            this.position.x - size / 2, 
            this.position.y - size / 2, 
            size, 
            size
        );
    };

    return Particle;
}());
/*
        
         * ParticlePool class
        
         */

var ParticlePool = (function () {
    var particles,
        firstActive = 0,
        firstFree = 0,
        duration = settings.particles.duration;

    function ParticlePool(length) {
        // create and populate particle pool

        particles = new Array(length);

        for (var i = 0; i < particles.length; i++)
            particles[i] = new Particle();
    }

    ParticlePool.prototype.add = function (x, y, dx, dy) {
        particles[firstFree].initialize(x, y, dx, dy);

        // handle circular queue

        firstFree++;

        if (firstFree == particles.length) firstFree = 0;

        if (firstActive == firstFree) firstActive++;

        if (firstActive == particles.length) firstActive = 0;
    };

    ParticlePool.prototype.update = function (deltaTime) {
        var i;

        // update active particles

        if (firstActive < firstFree) {
            for (i = firstActive; i < firstFree; i++)
                particles[i].update(deltaTime);
        }

        if (firstFree < firstActive) {
            for (i = firstActive; i < particles.length; i++)
                particles[i].update(deltaTime);

            for (i = 0; i < firstFree; i++) particles[i].update(deltaTime);
        }

        // remove inactive particles

        while (
            particles[firstActive].age >= duration &&
            firstActive != firstFree
        ) {
            firstActive++;

            if (firstActive == particles.length) firstActive = 0;
        }
    };

    ParticlePool.prototype.draw = function (context, image) {
        // draw active particles

        if (firstActive < firstFree) {
            for (i = firstActive; i < firstFree; i++)
                particles[i].draw(context, image);
        }

        if (firstFree < firstActive) {
            for (i = firstActive; i < particles.length; i++)
                particles[i].draw(context, image);

            for (i = 0; i < firstFree; i++) particles[i].draw(context, image);
        }
    };

    return ParticlePool;
})();
