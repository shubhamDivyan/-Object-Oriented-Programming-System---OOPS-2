class User {
    public name: string;
    private orgCode: string = "DuckCorp";
    protected role: string;

    constructor(name: string, role: string) {
        this.name = name;
        this.role = role;
    }

    introduce() {
        console.log(`I am ${this.name} from ${this.orgCode}`);
    }
}

class Manager extends User {
    getRole() {
        console.log(this.role);
       
    }
}

const u = new User("Daffy", "User");
u.introduce();

const m = new Manager("Daffy", "Manager");
m.introduce();
m.getRole();
