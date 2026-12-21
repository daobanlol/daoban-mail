const avatarColors = [
	{ background: "#3a3532", foreground: "#efe9e4" },
	{ background: "#33363a", foreground: "#e6eaef" },
	{ background: "#383338", foreground: "#efe6ef" },
	{ background: "#323733", foreground: "#e6efe8" },
	{ background: "#3a3730", foreground: "#efebe0" },
	{ background: "#30353a", foreground: "#e2e9ef" },
	{ background: "#393231", foreground: "#efe4e2" },
	{ background: "#34343a", foreground: "#e8e8f0" },
	{ background: "#363631", foreground: "#ecece2" },
	{ background: "#2f3536", foreground: "#e1eced" },
];

export function getAvatarColorStyle(identity: string): { backgroundColor: string; color: string } {
	let hash = 0;
	const stableIdentity = identity.trim().toLowerCase();

	for (let i = 0; i < stableIdentity.length; i++) {
		hash = (Math.imul(hash, 31) + stableIdentity.charCodeAt(i)) | 0;
	}

	const color = avatarColors[(hash >>> 0) % avatarColors.length];
	return { backgroundColor: color.background, color: color.foreground };
}
