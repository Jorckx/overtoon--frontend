export type imageType = {
  id: string,
	uuid: string,
	category?: string,
  url: string,
  type: string,
	name?: string,
	// avif?: string | null,
	// webp?: string | null,
	// lowress?: string | null,
	width?: string,
	height?: string,
	srcset?: string,
	ratio?: string,
	focus?: string | null,
	alt?: string,
	caption?: string,
  extension?: string,
  poster?: string | null,
};

export function getImages(imgQuery: string) {
	return {
		query: imgQuery,
		select: {
			id: true,
			uuid: true,
			category: true,
      url: true,
			type: true,
      name: true,
			// broken queries after update KQL 3.0.0 >> 3.1.0
			// avif: 'file.type == "image" ? file.srcset("avif") : null',
			// webp: 'file.type == "image" ? file.srcset("webp") : null',
			// lowress: 'file.type == "image" ? file.srcset("lowress") : null',
			width: 'file.type == "image" ? file.s3_width : null',
			height: 'file.type == "image" ? file.s3_height : null',
			srcset: true,
			ratio: true,
			focus: true,
			alt: true,
			caption: true,
      extension: true,
			// broken queries after update KQL 3.0.0 >> 3.1.0
      // poster: 'file.type == "video" && file.poster.isNotEmpty ? file.poster.toFile.url : null',
      poster: 'file.poster.toFile?.url'
    }
	};
}
