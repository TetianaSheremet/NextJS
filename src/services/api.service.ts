import {IUser} from "@/models/IUser";
import {IPost} from "@/models/IPost";
import {IComment} from "@/models/IComment";


const BaseUrl = 'https://jsonplaceholder.typicode.com/'


export const getAllUsers = async (): Promise<IUser[]>=>{
 const users = await fetch(BaseUrl+ 'users').then (value=>value.json())
  return users
}


export const getAllPosts = async():Promise<IPost[]> =>{
 const posts = await fetch (BaseUrl+'posts').then (value => value.json())
 return posts
}


export const getAllComments = async ():Promise<IComment[]>=>{
 const comments= await fetch (BaseUrl + '/comments').then(value => value.json())
 return comments
}
