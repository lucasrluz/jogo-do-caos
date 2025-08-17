let initial_point = { x: 250, y: 350 };

function drawn() {
    const ctx = canvas.getContext("2d");

    canvas.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        initial_point.x = e.clientX - rect.left;
        initial_point.y = e.clientY - rect.top;
    });

    ctx.beginPath();

    ctx.moveTo(250, 0);   
    ctx.lineTo(0, 500);  
    ctx.lineTo(500, 500);  
    ctx.closePath();

    ctx.strokeStyle = "white";
    ctx.lineWidth = 1;
    ctx.stroke();

    point();
}

function random_triangle_point() {
    return Math.floor(Math.random() * 3);
}

function point() {
    const triangle_points = [
        { x: 250, y: 0 },
        { x: 0, y: 500 },
        { x: 500, y: 500 },
    ];


    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    
    ctx.fillStyle = "white";
    ctx.fillRect(initial_point.x, initial_point.y, 1, 1);

    for (let i = 0; i < 100000; i++) {
        let random_triangle_point_value = random_triangle_point();
        const x = (triangle_points[random_triangle_point_value].x - initial_point.x) / 2 + initial_point.x;
        const y = (triangle_points[random_triangle_point_value].y - initial_point.y) / 2 + initial_point.y;

        initial_point = { x: x, y: y };

        ctx.fillStyle = "white";
        ctx.fillRect(initial_point.x, initial_point.y, 1, 1);
    }
}

drawn();
