import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'chutte.dev'
export const size = {
    width: 1200,
    height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
    // Fetch the Instrument Serif font
    const fontData = await fetch(
        new URL('https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf', import.meta.url)
    ).then((res) => res.arrayBuffer())

    return new ImageResponse(
        (
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'black',
                    position: 'relative',
                }}
            >
                {/* Gradient Background */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: '-20%',
                        right: '-10%',
                        width: '60%',
                        height: '60%',
                        background: 'radial-gradient(circle, rgba(45,212,191,0.3) 0%, rgba(0,0,0,0) 70%)',
                        filter: 'blur(40px)',
                    }}
                />

                {/* Subtle top left gradient */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-20%',
                        left: '-10%',
                        width: '40%',
                        height: '40%',
                        background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 70%)',
                        filter: 'blur(40px)',
                    }}
                />

                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10,
                    }}
                >
                    <h1
                        style={{
                            fontSize: 130,
                            fontFamily: '"Instrument Serif"',
                            color: 'white',
                            margin: 0,
                            lineHeight: 0.8,
                            letterSpacing: '-0.05em',
                        }}
                    >
                        chutte.dev
                    </h1>
                    <p
                        style={{
                            fontSize: 32,
                            fontFamily: 'sans-serif',
                            color: '#a1a1aa',
                            marginTop: 30,
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                        }}
                    >
                        Supun Sathsara
                    </p>
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [
                {
                    name: 'Instrument Serif',
                    data: fontData,
                    style: 'normal',
                    weight: 400,
                },
            ],
        }
    )
}
