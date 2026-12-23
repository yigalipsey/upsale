import React from "react";
import Head from "next/head";
import NewNavbar from "../../components/NewNavbar";
import FooterWithContact from "../../components/FooterWithContact";
import Pattern from "../../components/Pattern";
import ArticleRenderer from "../../components/ArticleRenderer";
import CallToAction from "../../components/CallToAction";
import RelatedArticlesSection from "../../components/RelatedArticlesSection";
import articleData from "../../data/articles/5-reasons-meeting-scheduling-generates-more-deals.json";

const FiveReasonsMeetingSchedulingGeneratesMoreDealsPage = () => {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Head>
        <title>{articleData.metadata.seo.title} | Upsale</title>
        <meta
          name="description"
          content={articleData.metadata.seo.description}
        />
        <meta name="keywords" content={articleData.metadata.seo.keywords} />
        <meta property="og:title" content={articleData.metadata.seo.title} />
        <meta
          property="og:description"
          content={articleData.metadata.seo.description}
        />
        <meta
          property="og:url"
          content={`https://upsaleil.com/articles/${articleData.id}`}
        />
        <meta property="og:site_name" content="Upsale" />
        <meta property="og:image" content={articleData.metadata.image} />
        <meta property="og:locale" content="he_IL" />
        <meta property="og:type" content="article" />
        <link
          rel="canonical"
          href={`https://upsaleil.com/articles/${articleData.id}`}
        />
      </Head>

      <NewNavbar />

      {/* כותרת המאמר */}
      <div className="relative text-white py-16 px-6 lg:px-24 overflow-hidden">
        <Pattern />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-3xl lg:text-4xl font-bold mb-6">
            {articleData.title}
          </h1>
        </div>
      </div>

      {/* תוכן המאמר */}
      <div className="py-16 px-6 lg:px-24">
        <ArticleRenderer articleData={articleData} />
        <RelatedArticlesSection currentArticleId={articleData.id} />
      </div>

      <div className="pb-24 md:pb-32">
        <CallToAction />
      </div>


      <FooterWithContact />
    </div>
  );
};

export default FiveReasonsMeetingSchedulingGeneratesMoreDealsPage;
