const puppeteer = require('puppeteer');
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.static(__dirname));

const PORT = 3000;

// Ensure directories exist
['01-website', '02-app', '03-campaign', '04-video'].forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
});

// Write links.txt
fs.writeFileSync('01-website/links.txt', 'Figma: https://figma.com/dummy\nPrototype: https://dummy.com');

const server = app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    const browser = await puppeteer.launch({ defaultViewport: { width: 1920, height: 1080 } });
    const page = await browser.newPage();

    try {
        // 01-website
        console.log('Generating website screenshots...');
        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'networkidle0' });
        
        // Let animations settle
        await new Promise(r => setTimeout(r, 1000));
        
        const hero = await page.$('#hero');
        if (hero) await hero.screenshot({ path: '01-website/homepage.png' });
        else await page.screenshot({ path: '01-website/homepage.png' });

        const visaTypes = await page.$('#visa-types');
        if (visaTypes) await visaTypes.screenshot({ path: '01-website/homepage-visa-types.png' });

        const howItWorks = await page.$('#how-it-works');
        if (howItWorks) await howItWorks.screenshot({ path: '01-website/homepage-steps.png' });

        const features = await page.$('#features');
        if (features) await features.screenshot({ path: '01-website/homepage-features.png' });

        const testimonials = await page.$('#testimonials');
        if (testimonials) await testimonials.screenshot({ path: '01-website/homepage-testimonials.png' });

        await page.goto(`http://localhost:${PORT}/apply.html`, { waitUntil: 'networkidle0' });
        await new Promise(r => setTimeout(r, 1000));
        await page.screenshot({ path: '01-website/apply-form.png' });

        await page.goto(`http://localhost:${PORT}/apply-success.html`, { waitUntil: 'networkidle0' });
        await new Promise(r => setTimeout(r, 1000));
        await page.screenshot({ path: '01-website/apply-success.png' });

        // 02-app
        console.log('Generating app screenshots...');
        await page.goto(`http://localhost:${PORT}/app-screens.html`, { waitUntil: 'networkidle0' });
        await new Promise(r => setTimeout(r, 1000));
        const phones = await page.$$('.phone-frame');
        if (phones.length > 0) await phones[0].screenshot({ path: '02-app/app-dashboard.png' });
        if (phones.length > 1) await phones[1].screenshot({ path: '02-app/app-apply.png' });
        if (phones.length > 2) await phones[2].screenshot({ path: '02-app/app-track.png' });

        // 03-campaign
        console.log('Generating campaign screenshots...');
        await page.goto(`http://localhost:${PORT}/campaign.html`, { waitUntil: 'networkidle0' });
        await new Promise(r => setTimeout(r, 1000));
        
        const postFrame = await page.$('.post-frame');
        if (postFrame) await postFrame.screenshot({ path: '03-campaign/post-1x1.png' });

        const storyFrame = await page.$('.story-frame');
        if (storyFrame) await storyFrame.screenshot({ path: '03-campaign/story-9x16.png' });

        const bannerFrame = await page.$('.banner-frame');
        if (bannerFrame) await bannerFrame.screenshot({ path: '03-campaign/banner.png' });

        console.log('Done generating all screenshots!');

    } catch (e) {
        console.error(e);
    } finally {
        await browser.close();
        server.close();
    }
});
