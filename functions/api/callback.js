export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const code = url.searchParams.get('code');

  if (!code) {
    return new Response('No authorization code provided by GitHub.', { status: 400 });
  }

  const clientId = env.GITHUB_CLIENT_ID;
  const clientSecret = env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return new Response(
      'Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET in Cloudflare Pages environment variables.',
      { status: 500 }
    );
  }

  try {
    const response = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        'user-agent': 'Decap-CMS-Cloudflare-OAuth',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const data = await response.json();
    const token = data.access_token;
    const provider = 'github';

    if (!token) {
      return new Response(
        `Failed to obtain access token from GitHub: ${JSON.stringify(data)}`,
        { status: 401 }
      );
    }

    const content = `<!doctype html>
<html>
  <head><title>Authorizing...</title></head>
  <body>
    <script>
      (function() {
        function receiveMessage(e) {
          window.opener.postMessage(
            'authorization:${provider}:success:{"token":"${token}","provider":"${provider}"}',
            e.origin
          );
          window.removeEventListener("message", receiveMessage, false);
          window.close();
        }
        window.addEventListener("message", receiveMessage, false);
        window.opener.postMessage("authorizing:${provider}", "*");
      })();
    </script>
  </body>
</html>`;

    return new Response(content, {
      headers: { 'content-type': 'text/html;charset=UTF-8' },
    });
  } catch (err) {
    return new Response(`Authentication error: ${err.message}`, { status: 500 });
  }
}
