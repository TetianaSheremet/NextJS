import {IComment} from "@/models/IComment";
import Link from "next/link";

type Props = {
    comment:IComment
}

export const CommentComponent = ({comment}:Props) => {


    return (
        <div>

            <Link href={{pathname:'/comments/'+comment.id, query:{data:JSON.stringify(comment)}}}> {comment.postId}--{comment.id} {comment.name}{comment.body}</Link>
        </div>
    );
};
