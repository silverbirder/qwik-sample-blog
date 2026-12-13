import { expect, test } from "@playwright/test";

const demoPages = ["/", "/blog/", "/blog/contents/Good_Smart_Gadget/"];

for (const pathname of demoPages) {
  test(`${pathname} serves a demo page with noindex`, async ({ request }) => {
    const response = await request.get(pathname);
    const html = await response.text();
    const [head] = html.split("</head>", 1);
    const robots = head.match(
      /<meta\b(?=[^>]*\bname="robots")[^>]*\bcontent="([^"]*)"/,
    )?.[1];

    expect(response.status()).toBe(200);
    expect(robots).toBe("noindex");
  });
}
