import { Blobatar } from "@blobatar/react";
import "blobatar/motion.css";
import type { BlobatarAvatarProps } from "./types/blobatar-avatar-props";

export default function BlobatarAvatar({
	name,
	size,
	className = "",
}: BlobatarAvatarProps) {
	return (
		<Blobatar
			name={name}
			size={size}
			animate="hover"
			className={`shrink-0 ${className}`.trim()}
		/>
	);
}
