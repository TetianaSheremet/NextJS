import {IUser} from "@/models/IUser";
import Link from "next/link";

type Props ={
    user:IUser
}

export const UserComponent = ({user}:Props) => {
    return (


          <div>
            <Link href={{pathname:'/users/'+user.id.toString(),query: {data: JSON.stringify(user)}}}> {user.id} {user.name}</Link>
          </div>


    );
};
