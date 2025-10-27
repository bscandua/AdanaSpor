export default {
  async fetch(request) {
    const url = new URL(request.url);
    const streamID = url.searchParams.get('ID');

    if (!streamID) {
      return new Response('Missing ID parameter', { status: 400 });
    }

    const targetUrl = `https://popcdn.day/on.php?stream=${encodeURIComponent(streamID)}`;

    const fetchResponse = await fetch(targetUrl, {
      headers: {
        'Host': 'popcdn.day',
        'Connection': 'keep-alive',
        'User-Agent': 'okhttp/4.12.0',
        'Accept': '*/*',
        'Referer': 'https://freeshot.live/',
        'Accept-Encoding': 'gzip, deflate',
        'Accept-Language': 'tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7',
      }
    });

    if (!fetchResponse.ok) {
      return new Response('Failed to fetch source', { status: 502 });
    }

    let html = await fetchResponse.text();

    html = html.replace('embed.html', 'tracks-v1/index.fmp4.m3u8');
    html = html.replace('&remote=no_check_ip', '');

    // Extract iframe src using regex
    const match = html.match(/frameborder="0" src="(.*?)"/);

    if (!match || !match[1]) {
      return new Response('Stream link not found', { status: 500 });
    }

    const streamLink = match[1];

    return Response.redirect(streamLink, 302);
  }
}