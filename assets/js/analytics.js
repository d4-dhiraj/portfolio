// Keep analytics to route and action names. Never send contact form fields.
(function () {
    var ingestHost = 'https://us.i.posthog.com';
    var publicKey = 'phc_v7iP99LfPFaTvZBTJskF7J9oZDVtFJbcWJAueY2BZN5Q';
    var testEvent = new URLSearchParams(window.location.search).get('analytics_test') === '1';
    var route = window.location.pathname.replace(/index\.html$/, '') || '/';
    var referrerHost = '';

    try {
        referrerHost = document.referrer ? new URL(document.referrer).hostname : '';
    } catch (_) {
        referrerHost = '';
    }

    // PostHog's browser snippet queues events until its SDK loads.
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split('.');2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement('script')).type='text/javascript',p.crossOrigin='anonymous',p.async=!0,p.src=s.api_host.replace('.i.posthog.com','-assets.i.posthog.com')+'/static/array.js',(r=t.getElementsByTagName('script')[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a='posthog',u.people=u.people||[],Object.defineProperty(u,'toString',{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e='posthog';return'posthog'!==a&&(e+='.'+a),t||(e+=' (stub)'),e}}),Object.defineProperty(u.people,'toString',{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+'.people (stub)'}}),o='init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups reset get_distinct_id get_session_id get_property set_config'.split(' '),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

    posthog.init(publicKey, {
        api_host: ingestHost,
        defaults: '2026-08-30',
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: false,
        disable_session_recording: true,
        person_profiles: 'identified_only'
    });

    function capture(event, properties) {
        posthog.capture(event, Object.assign({
            route: route,
            test_event: testEvent
        }, properties || {}));
    }

    var campaignSource = new URLSearchParams(window.location.search).get('utm_source');
    var allowedSources = ['google', 'bing', 'duckduckgo', 'linkedin', 'github', 'chatgpt', 'claude', 'perplexity'];
    var organicReferrer = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|brave\.com|ecosia\.org)$/.test(referrerHost);
    var source = allowedSources.includes((campaignSource || '').toLowerCase())
        ? campaignSource.toLowerCase() : (organicReferrer ? 'organic_search' : 'direct_or_other');

    window.portfolioAnalytics = { capture: capture };
    capture('portfolio_page_viewed', {
        referrer_host: referrerHost,
        source: source
    });

    document.addEventListener('click', function (event) {
        // Include the hero, About, web resume, and footer resume links.
        if (event.target.closest('a[href*="drive.google.com/file/"], a[href="/resume/"]')) {
            capture('resume_clicked');
        }
    });
}());
