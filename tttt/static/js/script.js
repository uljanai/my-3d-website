// 1. Создаем сцену и камеру
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true }); // Включаем сглаживание

renderer.setSize(window.innerWidth, 500); // Высота области анимации
document.getElementById('canvas-container').appendChild(renderer.domElement);

// 2. Создаем частицы (геометрия)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1500; // Количество точек (можно менять)

const posArray = new Float32Array(particlesCount * 3); // x, y, z для каждой точки

// Заполняем случайными координатами
for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10; // Разброс частиц
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// 3. Создаем материал для точек
const material = new THREE.PointsMaterial({
    size: 0.02,
    color: '#00ffee', // Голубое свечение
    transparent: true,
    opacity: 0.8
});

// 4. Объединяем в объект и добавляем в сцену
const particlesMesh = new THREE.Points(particlesGeometry, material);
scene.add(particlesMesh);

camera.position.z = 3;

// 5. Функция анимации
function animate() {
    requestAnimationFrame(animate);

    // Вращаем всё поле частиц
    particlesMesh.rotation.y += 0.002;
    particlesMesh.rotation.x += 0.001;

    // Отрисовка
    renderer.render(scene, camera);
}

// Запускаем!
animate();

// Чтобы анимация не ломалась при изменении размера окна
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, 500);
});