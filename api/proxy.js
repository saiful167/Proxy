// api/proxy.js
export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const targetUrl = 'https://8t09wa0n0a.execute-api.ap-south-1.amazonaws.com/poc/api/v3/parent-user/check-pin';

    try {
        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json, text/plain, */*'
            },
            body: JSON.stringify({
                phone: req.body.phone,
                pin: req.body.pin,
                deviceId: req.body.deviceId || "saiful-default-id",
                details: {
                    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
                    platform: "Win32",
                    language: "en-US"
                }
            })
        });

        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'Server Proxy Error', error: error.message });
    }
}

