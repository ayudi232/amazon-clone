// import { UserDocument } from "../models/userModel"; // or your user type
export{}
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}