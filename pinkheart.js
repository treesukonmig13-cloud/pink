// JavaScript for creating hearts dynamically
document.addEventListener('DOMContentLoaded', () => {
    const heartContainer = document.getElementById('heart-container');
    const numberOfHearts = 50; // Number of hearts to display at once

    // Array of pink shades to use
    const pinkShades = ['#ffc0cb', '#ffb6c1', '#ff69b4', '#ff1493', '#db7093', '#c71585', '#e75480'];

    // แก้ไขในไฟล์ JavaScript หรือในแท็ก <script> ของคุณ

const createHeart = () => {
    const heart = document.createElement('div');
    heart.className = 'heart';

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDuration = `${Math.random() * 5 + 8}s`;
    heart.style.animationDelay = `${Math.random() * 5}s`;

    // --- ส่วนที่แก้ไข ---
    // สุ่มขนาดของหัวใจ
    const size = Math.random() * 20 + 10; // ขนาดระหว่าง 10px ถึง 30px

    // ลบบรรทัดเก่า 2 บรรทัดนี้ออก:
    // heart.style.width = `${size}px`;
    // heart.style.height = `${size}px`;

    // เพิ่มบรรทัดใหม่นี้เข้าไป:
    heart.style.setProperty('--heart-size', `${size}px`);

    // --- จบส่วนที่แก้ไข ---


    // สุ่มเฉดสีชมพู
    const randomColor = pinkShades[Math.floor(Math.random() * pinkShades.length)];
    heart.style.setProperty('--heart-color', randomColor);

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);
};

// ส่วนที่เหลือของ JavaScript ไม่ต้องแก้ไข
    // Create hearts at different intervals up to the specified number
    for (let i = 0; i < numberOfHearts; i++) {
        setTimeout(createHeart, i * 50);
    }
    // Continuously create new hearts
    setInterval(createHeart, 100
    );
});

