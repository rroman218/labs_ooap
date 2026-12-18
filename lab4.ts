
/**
 * Target — інтерфейс, який очікує ноутбук.
 * Ноутбук може заряджатися через стандартний зарядний пристрій.
 */
interface Target {
    charge(): string;
}

/**
 * NewWagonSystem — сучасна система електроживлення.
 * Має сумісну розетку для ноутбука.
 */
class NewWagonSystem implements Target {
    public charge(): string {
        return 'Ноутбук заряджається від сучасної розетки нового вагона.';
    }
}

/**
 * OldWagonSystem — стара система електроживлення.
 * Її розетка несумісна із зарядним пристроєм ноутбука.
 */
class OldWagonSystem {
    public oldSocket(): string {
        return 'Отримано електроенергію зі старої радянської розетки.';
    }
}

/**
 * Adapter — адаптер, який робить стару систему
 * сумісною з інтерфейсом ноутбука.
 */
class Adapter implements Target {
    private oldSystem: OldWagonSystem;

    constructor(oldSystem: OldWagonSystem) {
        this.oldSystem = oldSystem;
    }

    public charge(): string {
        const result = this.oldSystem.oldSocket();

        return `Адаптер перетворив живлення.
${result}
Ноутбук успішно заряджається через адаптер.`;
    }
}

/**
 * Laptop — клієнтський код.
 * Ноутбук працює з будь-яким об'єктом Target.
 */
function laptop(target: Target): void {
    console.log(target.charge());
}

// Перевірка роботи сучасної системи
console.log('=== НОВИЙ ВАГОН ===');

const newWagon = new NewWagonSystem();
laptop(newWagon);

console.log('');

// Перевірка роботи старої системи без адаптера
console.log('=== СТАРИЙ ВАГОН БЕЗ АДАПТЕРА ===');

const oldWagon = new OldWagonSystem();
console.log('Стара розетка несумісна із зарядним пристроєм ноутбука.');

console.log('');

// Перевірка роботи старої системи з адаптером
console.log('=== СТАРИЙ ВАГОН З АДАПТЕРОМ ===');

const adapter = new Adapter(oldWagon);
laptop(adapter);
