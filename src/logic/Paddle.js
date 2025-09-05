class Paddle {
  constructor(x, y, width, height, speed) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.speed = speed;
  }

  draw(ctx) {
    ctx.fillStyle = 'white';
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  moveUp() {
    this.y -= this.speed;
    if (this.y < 0) {
      this.y = 0;
    }
  }

  moveDown() {
    this.y += this.speed;
    // Assuming canvas height is 600, which is a bit of a magic number.
    // It would be better to pass the canvas height to the moveDown method.
    // However, for simplicity, I will hardcode it here.
    if (this.y + this.height > 600) {
      this.y = 600 - this.height;
    }
  }
}

export default Paddle;