export class SuccessResponse {
  static withData<T>(data:T, message:string='Request Successfull') {
    return {
      message,
      data,
    };
  }
  static empty(message:string="Request Successfull") {
    return {
      message,
      data: null,
    };
  }
}
