//Error built-in class provided by js/nodejs usiko extend kiya hai bsss(inheritance->child class parengt class ko inherit kar lia so parent class ka saari propertirs and methods + khud bhi kuch ho skta hai) ,//So, ApiError is just an Error but with extra properties (code and success and message ,if overlapped then re-asigned/overwrite the values).

class CustomError extends Error{
    constructor(errorCode=500,errorMessage='Something went wrong!'){
        super(errorMessage); // parent class Error constructor ko call kiya using super
        this.code=errorCode // nothing but custom property in child class not found in original Error class ,oringinal class Error mein mianly message or stack property hota h
        // this.message=errorMessage // no need to overwrite since already done in super(errorMessage)
        this.success=false //another custome property
    }
} 
//super calls the constructor of the parent class (Error in this case) in the child class.
//The Error class expects the error message in its constructor, e.g. new Error("Something went wrong").
// super(errorMessage) passes your message up to Error class, so that: 
//this.message gets set properly (behind the scenes)
// and all other things of erorr liek this.stack automatic get setted  behind the scenes

//🔴 What happens if you don’t use super(message)?
//JavaScript will throw a ReferenceError: Must call super constructor in derived class before accessing 'this'
// because in classes that extend another class(parent class), you must call super() in child class before using this.
//Even if that restriction didn’t exist, the error message wouldn’t be properly set — your custom error would have an empty message and stack.though this.code and this.success hojaat set

export default CustomError