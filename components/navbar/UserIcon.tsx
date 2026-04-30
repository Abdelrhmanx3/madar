import Image from "next/image";
import { FaUserCircle } from "react-icons/fa";
function UserIcon({ imageUrl }: { imageUrl?: string }) {
    if (imageUrl) {
        return (
            <Image
                src={imageUrl}
                alt="userIcon"
                width={32}
                height={32}
                className="rounded-full object-cover w-6 h-6"
            />
        );
    }
    return (
        <FaUserCircle className="rounded-full text-indigo-400 h-6! w-6! " />
    );
}

export default UserIcon;
