function signup(userName){
    let users=["alekhya","eppanapelli","alekhya.17"];
    if(users.includes(userName))
    {
        return "User Already Registered, Please Login";
    }
    users.push(userName);
        return "SignUp successfull, Please Login";
}
console.log(signup("alekhya.21"));