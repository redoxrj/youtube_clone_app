class ApiResponse{
    // is ApiResponse ka jab bhi object bnein by defult/object bntey hi uske sath(that newly creeated object ke saath) ye saari properties assign ho jaaye automatically , that's why used constructor here
  constructor(statusCode=200,message='ok',data=null,success=true){ // here order of args/paramter matters
    this.statusCode = statusCode
    this.success = success
    this.message = message
    this.data = data

  }
}

export default ApiResponse