export default {
  async fetch(request) {
    const url = new URL(request.url);
    const Live = url.searchParams.get("ID");

    if (!Live) {
      return new Response("Kanal ID belirtilmemiş.", { status: 400 });
    }

    const channels = [
      { Number: "1", ChannelID: "androstreamlivebs1.m3u8" },
      { Number: "2", ChannelID: "androstreamlivebs2.m3u8" },
      { Number: "3", ChannelID: "androstreamlivebs3.m3u8" },
      { Number: "4", ChannelID: "androstreamlivebs4.m3u8" },
      { Number: "5", ChannelID: "androstreamlivebs5.m3u8" },
      { Number: "6", ChannelID: "androstreamlivebsm1.m3u8" },
      { Number: "7", ChannelID: "androstreamlivebsm2.m3u8" },
      { Number: "8", ChannelID: "androstreamlivess1.m3u8" },
      { Number: "9", ChannelID: "androstreamlivess2.m3u8" },
      { Number: "10", ChannelID: "androstreamlivets.m3u8" },
      { Number: "11", ChannelID: "androstreamlivets1.m3u8" },
      { Number: "12", ChannelID: "androstreamlivets2.m3u8" },
      { Number: "13", ChannelID: "androstreamlivets3.m3u8" },
      { Number: "14", ChannelID: "androstreamlivets4.m3u8" },
      { Number: "15", ChannelID: "androstreamlivesm1.m3u8" },
      { Number: "16", ChannelID: "androstreamlivesm2.m3u8" },
      { Number: "17", ChannelID: "androstreamliveidm.m3u8" },
      { Number: "18", ChannelID: "androstreamlivecbcs.m3u8" },
      { Number: "19", ChannelID: "androstreamlivefb.m3u8" },
      { Number: "20", ChannelID: "androstreamlivegs.m3u8" },
      { Number: "21", ChannelID: "androstreamlivesptstv.m3u8" },
      { Number: "22", ChannelID: "androstreamlivetrts.m3u8" },
      { Number: "23", ChannelID: "androstreamlivetrtsy.m3u8" },
      { Number: "24", ChannelID: "androstreamlivetrt1.m3u8" },
      { Number: "25", ChannelID: "androstreamliveas.m3u8" },
      { Number: "26", ChannelID: "androstreamlivea2.m3u8" },
      { Number: "27", ChannelID: "androstreamlivetjk.m3u8" },
      { Number: "28", ChannelID: "androstreamliveht.m3u8" },
      { Number: "29", ChannelID: "androstreamliveatv.m3u8" },
      { Number: "30", ChannelID: "androstreamlivetv8.m3u8" },
      { Number: "31", ChannelID: "androstreamlivetv85.m3u8" },
      { Number: "32", ChannelID: "yayinnbatv.m3u8" },
      { Number: "33", ChannelID: "androstreamlivees1.m3u8" },
      { Number: "34", ChannelID: "androstreamlivees2.m3u8" },
      { Number: "35", ChannelID: "androstreamlivetb1.m3u8" },
      { Number: "36", ChannelID: "androstreamlivetb2.m3u8" },
      { Number: "37", ChannelID: "androstreamlivetb3.m3u8" },
      { Number: "38", ChannelID: "androstreamlivetb4.m3u8" },
      { Number: "39", ChannelID: "androstreamlivetb5.m3u8" },
      { Number: "40", ChannelID: "androstreamlivetb6.m3u8" },
      { Number: "41", ChannelID: "androstreamlivetb7.m3u8" },
      { Number: "42", ChannelID: "androstreamlivetb8.m3u8" },
      { Number: "43", ChannelID: "androstreamliveexn1.m3u8" },
      { Number: "44", ChannelID: "androstreamliveexn2.m3u8" },
      { Number: "45", ChannelID: "androstreamliveexn3.m3u8" },
      { Number: "46", ChannelID: "androstreamliveexn4.m3u8" },
      { Number: "47", ChannelID: "androstreamliveexn5.m3u8" },
      { Number: "48", ChannelID: "androstreamliveexn6.m3u8" },
      { Number: "49", ChannelID: "androstreamliveexn7.m3u8" },
      { Number: "50", ChannelID: "androstreamliveexn8.m3u8" },
    ];

    const channel = channels.find(c => c.Number === Live);
    if (!channel) {
      return new Response("Kanal bulunamadı.", { status: 404 });
    }

    const headers = {
      "Accept": "*/*",
      "Accept-Encoding": "gzip",
      "Accept-Language": "tr-TR,tr;q=0.9",
      "Connection": "keep-alive",
      "Referer": Live,
      "User-Agent": "okhttp/4.12.0",
    };

    async function getData(url) {
      const res = await fetch(url, { headers });
      return await res.text();
    }

    try {
      const site = await getData("https://netspor.co/");
      const scriptMatch = site.match(/script src="(.*?)"/);
      if (!scriptMatch) throw new Error("Script bulunamadı");
      const scriptUrl = "https://netspor.co/" + scriptMatch[1];

      const jsData = await getData(scriptUrl);
      const jsonUrlMatch = jsData.match(/"url": "(.*?)"/);
      if (!jsonUrlMatch) throw new Error("URL bulunamadı");
      const jsonUrl = "https://netspor.co/" + jsonUrlMatch[1];

      const site2 = await getData(jsonUrl);
      const baseMatch = site2.match(/var\s+baseurls\s*=\s*\[\s*["']([^"']+)["']/);
      if (!baseMatch) throw new Error("baseurls bulunamadı");
      const baseLink = baseMatch[1].trim();

      const finalLink = baseLink + channel.ChannelID;

      return Response.redirect(finalLink, 302);

    } catch (err) {
      return new Response("Hata: " + err.message, { status: 500 });
    }
  }
};