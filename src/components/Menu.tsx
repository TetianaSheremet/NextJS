import Link from "next/link";

export const Menu = () => {
    return (
        <>
        <ul>

            <li>

            </li>
                    <Link href='/'>Home</Link>
            <li>
                <Link href='/comments'>Comments</Link>
            </li>

            <li>
                <Link href='/posts'>Posts</Link>
            </li>

            <li>
                <Link href='/users'>Users</Link>
            </li>
        </ul>


        </>
    );
};
