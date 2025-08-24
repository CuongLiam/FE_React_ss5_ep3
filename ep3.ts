class Employee{
    public name : string;
    protected company : string;
    private phone : string;
    constructor(name : string, company : string, phone : string){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    printInfo(){
        console.log(this.name);
        console.log(this.company);
        console.log(this.phone);
    }
}

let employee = new Employee('홍길동', '삼성전자', '010-1234-1234');
employee.printInfo();