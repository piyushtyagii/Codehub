class ErrorHandler extends Error{
    constructor(message,statusCode){
        super(message); //pass the message to error class constructor
        this.statusCode = statusCode;

        Error.captureStackTrace(this,this.constructor);//capture the stack trace for this errorhadler instance,and skip the constructor itselt to make it cleaner
        //stack trace is the track of functions which lead to the error
    }
}

export default ErrorHandler;