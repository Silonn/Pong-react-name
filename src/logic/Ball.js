class Ball {
  constructor(x, y, radius, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.closePath();
  }

  move() {
    this.x += this.dx;
    this.y += this.dy;
  }

  checkCollision(paddle) {
    if (
      this.x > paddle.x &&
      this.x < paddle.x + paddle.width &&
      this.y > paddle.y &&
      this.y < paddle.y + paddle.height
    ) {
      this.dx = -this.dx;
    }
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.dx = -this.dx;
  }
}

export default Ball;