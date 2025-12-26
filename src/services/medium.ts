export interface MediumPost {
    title: string;
    pubDate: string;
    link: string;
    guid: string;
    author: string;
    thumbnail: string;
    description: string;
    content: string;
    categories: string[];
}

export const FALLBACK_IMAGES = [
    'https://images.unsplash.com/photo-1611974765270-ca12586343bb?auto=format&fit=crop&q=80&w=800', // Stock chart
    'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800', // Stock tickers
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800', // Data viz
    'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&q=80&w=800', // Abstract mesh
    'https://images.unsplash.com/photo-1639322537228-ad7117a7a66b?auto=format&fit=crop&q=80&w=800', // Crypto/Blockchain feel
    'https://images.unsplash.com/photo-1526304640152-d4619684e484?auto=format&fit=crop&q=80&w=800', // Growth arrow
    'https://images.unsplash.com/photo-1535320903710-d9cf7605024e?auto=format&fit=crop&q=80&w=800', // Minimal landscape
    'https://images.unsplash.com/photo-1565514020176-db79238b6d87?auto=format&fit=crop&q=80&w=800'  // Abstract coins
];

export function getFallbackImage(title: string): string {
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
        hash = title.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % FALLBACK_IMAGES.length;
    return FALLBACK_IMAGES[index];
}


export async function fetchMediumPosts(): Promise<MediumPost[]> {
    try {
        const response = await fetch(
            'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@factorlab'
        );

        if (!response.ok) {
            throw new Error('Failed to fetch Medium posts');
        }

        const data = await response.json();

        if (data.status !== 'ok') {
            throw new Error('Failed to parse Medium feed');
        }

        return data.items.map((item: any) => {
            // Attempt to find an image in the content if thumbnail is empty
            let img = item.thumbnail;
            if (!img || img.length === 0) {
                const imgMatch = item.description.match(/<img[^>]+src="([^">]+)"/);
                if (imgMatch) {
                    img = imgMatch[1];
                }
            }
            // Double check content if description didn't have one
            if ((!img || img.length === 0) && item.content) {
                const contentImgMatch = item.content.match(/<img[^>]+src="([^">]+)"/);
                if (contentImgMatch) {
                    img = contentImgMatch[1];
                }
            }

            return {
                title: item.title,
                pubDate: item.pubDate,
                link: item.link,
                guid: item.guid,
                author: item.author,
                thumbnail: img || getFallbackImage(item.title),
                description: stripHtml(item.description),
                categories: item.categories || [],
                content: item.content
            };
        });

    } catch (error) {
        console.error("Error fetching Medium posts:", error);
        return [];
    }
}

function stripHtml(html: string): string {
    // Create a temporary element to extract text content
    // Note: Since this runs in browser, we can use DOM parser or simple regex
    // Regex is safer for a quick utility without DOM overhead in non-component files
    // However, Medium descriptions often start with an image, so we want to skip that.

    let text = html.replace(/<[^>]*>?/gm, ''); // Strip tags
    text = text.replace(/&nbsp;/g, ' '); // Replace standard entity
    text = text.replace(/&#8217;/g, "'"); // Replace standard entity

    return text.substring(0, 160).trim() + '...';
}
