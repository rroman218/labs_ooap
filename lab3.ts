
/**
 * Product — спільний інтерфейс для всіх геометричних фігур.
 */
interface Figure {
    calculateArea(): number;
    getColor(): string;
    getCircumcircleCenter(): { x: number; y: number };
    draw(): string;
}

/**
 * Concrete Product 1 — Коло.
 */
class Circle implements Figure {
    constructor(
        private x: number,
        private y: number,
        private radius: number,
        private color: string
    ) {}

    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }

    getColor(): string {
        return this.color;
    }

    getCircumcircleCenter() {
        return { x: this.x, y: this.y };
    }

    draw(): string {
        return `Коло з радіусом ${this.radius}`;
    }
}

/**
 * Concrete Product 2 — Прямокутник.
 */
class Rectangle implements Figure {
    constructor(
        private x: number,
        private y: number,
        private width: number,
        private height: number,
        private color: string
    ) {}

    calculateArea(): number {
        return this.width * this.height;
    }

    getColor(): string {
        return this.color;
    }

    getCircumcircleCenter() {
        return { x: this.x, y: this.y };
    }

    draw(): string {
        return `Прямокутник ${this.width} x ${this.height}`;
    }
}

/**
 * Concrete Product 3 — Трикутник.
 */
class Triangle implements Figure {
    constructor(
        private x: number,
        private y: number,
        private a: number,
        private b: number,
        private c: number,
        private color: string
    ) {}

    calculateArea(): number {
        const p = (this.a + this.b + this.c) / 2;

        return Math.sqrt(
            p * (p - this.a) * (p - this.b) * (p - this.c)
        );
    }

    getColor(): string {
        return this.color;
    }

    getCircumcircleCenter() {
        return { x: this.x, y: this.y };
    }

    draw(): string {
        return `Трикутник зі сторонами ${this.a}, ${this.b}, ${this.c}`;
    }
}

/**
 * Creator — базовий клас із фабричним методом.
 */
abstract class Creator {
    public abstract factoryMethod(
        x: number,
        y: number,
        color: string
    ): Figure;

    public createFigure(
        x: number,
        y: number,
        color: string
    ): Figure {
        return this.factoryMethod(x, y, color);
    }
}

/**
 * Concrete Creator 1 — створює коло.
 */
class CircleCreator extends Creator {
    constructor(private radius: number) {
        super();
    }

    public factoryMethod(
        x: number,
        y: number,
        color: string
    ): Figure {
        return new Circle(x, y, this.radius, color);
    }
}

/**
 * Concrete Creator 2 — створює прямокутник.
 */
class RectangleCreator extends Creator {
    constructor(
        private width: number,
        private height: number
    ) {
        super();
    }

    public factoryMethod(
        x: number,
        y: number,
        color: string
    ): Figure {
        return new Rectangle(
            x, y, this.width, this.height, color
        );
    }
}

/**
 * Concrete Creator 3 — створює трикутник.
 */
class TriangleCreator extends Creator {
    constructor(
        private a: number,
        private b: number,
        private c: number
    ) {
        super();
    }

    public factoryMethod(
        x: number,
        y: number,
        color: string
    ): Figure {
        return new Triangle(
            x, y, this.a, this.b, this.c, color
        );
    }
}

/**
 * Client — користувацький інтерфейс.
 */
function clientCode(
    creator: Creator,
    x: number,
    y: number,
    color: string
): void {
    const figure = creator.createFigure(x, y, color);
    const center = figure.getCircumcircleCenter();

    console.log("Фігура:", figure.draw());
    console.log("Колір:", figure.getColor());
    console.log("Площа:", figure.calculateArea().toFixed(2));
    console.log(
        `Центр описаного кола: X = ${center.x}, Y = ${center.y}`
    );
    console.log("------------------------------");
}

/**
 * Application — вибір фігури користувачем.
 */
console.log("=== ГЕОМЕТРИЧНІ ФІГУРИ ===");

console.log("\n1. Коло");
clientCode(
    new CircleCreator(5),
    10, 20, "Червоний"
);

console.log("\n2. Прямокутник");
clientCode(
    new RectangleCreator(6, 4),
    15, 25, "Синій"
);

console.log("\n3. Трикутник");
clientCode(
    new TriangleCreator(3, 4, 5),
    5, 10, "Зелений"
);
