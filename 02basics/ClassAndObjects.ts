interface User {
    readonly dbId:number
    email:string,
    userId:number,
    goggleId?:string,
    // startTrial?:()=> string
    // startTrial():string
    startTrial:()=>string
    getCoupon(couponname:string,value:number):string
}

class UserCls implements User{
    readonly dbId:number;
    email:string;
    userId:number;
    goggleId?:string;

    constructor(dbId:number, email:string, userId: number, goggleId: string){
        this.dbId = dbId;
        this.email = email;
        this.userId = userId;
        this.goggleId = goggleId;
    }

    startTrial():string{
        return "demo";
    }

    getCoupon(couponname:string, value:number):string{
        return couponname+value.toString()+" "+this.dbId;
    }
}

class AdminUserCls extends UserCls{
    role:string;

    constructor(dbId:number, email:string, userId: number, goggleId: string){
        super(dbId, email, userId, goggleId);
        this.role = "admin";
    }

    getRole():string{
        return this.role;
    }

    getCoupon(couponname:string, value:number):string{
        return couponname+value.toString()+" admin "+this.dbId;
    }
}

let user1 = new UserCls(12, "user1@gmail.com",12,"user1@gg.com");
console.log(user1.getCoupon("demo", 1));

const adminUser = new AdminUserCls(112, "user11@gmail.com",112,"user11@gg.com");
console.log(adminUser.getRole());
console.log(adminUser.getCoupon("demo",123));