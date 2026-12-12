# Homepage Earth visual sources

The supplied Earth day/night image guided the visual treatment. The live globe uses these NASA image sources:

| Local asset | Source | Processing |
| --- | --- | --- |
| `earth-day-west.webp`, `earth-day-east.webp` | [Blue Marble: Next Generation, July base map](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/) | NASA's 5400 × 2700 JPEG resized to 4096 × 2048, lightly sharpened, and split into two 2048 × 2048 WebP textures. |
| `earth-night-lights.webp` | [Earth At Night](https://science.nasa.gov/svs/earth-at-night-wms/) | NASA's 2048 × 1024 image converted to WebP. |
| `earth-clouds.webp` | [The Blue Marble: true-color global imagery](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/) | NASA's 2048 × 1024 cloud composite converted to WebP. |
| `hero-earth-poster.webp` | Live WebGL scene using the textures above | Captured at the scene's initial camera angle and lighting, then encoded as WebP for reduced-motion and WebGL fallback. |

These assets are credited to NASA Earth Observatory and NASA Scientific Visualization Studio. [NASA's media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) permit informational website and computer-graphics use of NASA imagery, including texture maps. This site does not imply NASA endorsement.
