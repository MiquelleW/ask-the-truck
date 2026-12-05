# ask-the-truck

## How it works

1. When someone types in a question and clicks Ask, my page sends it to my proxy-key server on Render.
2. My server adds the Gemini API key and sends the question to Gemini.
3. Gemini sends an answer back through my server. My page displays the answer.

## Where the key is

I keep my Gemini API key stored on Render as an environment variable named GEMINI_API_KEY.
I made sure the key isn't exposed in my GitHub repo or on my webpage. I also searched my repo for AIza to double-check that the key wasn't accidentally included.

## Links

- Live site: https://miquellew.github.io/ask-the-truck/
- proxy-key: https://proxy-key-3t09.onrender.com
