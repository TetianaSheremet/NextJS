import {IPost} from "@/models/IPost";
import Link from "next/link";


type Props = {

    post:IPost
}

export const PostComponent = ({post}:Props) => {


    return (
        <div>

            <Link href={{pathname:'/posts/'+post.id.toString(), query:{data:JSON.stringify(post)}}}>{post.id}.{post.body}<br/>{post.title}</Link>
        </div>
    );
};
