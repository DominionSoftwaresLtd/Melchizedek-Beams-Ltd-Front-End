import { useState } from 'react';
import PageHero from '../components/common/PageHero';

/**
 * @typedef {Object} Resource
 * @property {string} id
 * @property {string} title
 * @property {'Devotional' | 'Study Guide' | 'Audio / Video' | 'Reading Plan'} category
 * @property {string} description
 * @property {string} externalUrl
 * @property {string} provider
 * @property {'PDF' | 'External Link' | 'Video' | 'App Plan'} format
 */

/** @type {Resource[]} */
const resources = [
  // ── Devotionals ──────────────────────────────────────────────
  {
    id: 'our-daily-bread',
    title: 'Our Daily Bread — Daily Devotional',
    category: 'Devotional',
    description:
      'Short, Scripture-rooted daily readings from one of the most trusted devotional publishers. Available online, as a PDF, or through their app.',
    externalUrl: 'https://odb.org/',
    provider: 'Our Daily Bread Ministries',
    format: 'External Link',
  },
  {
    id: 'devo-spurgeon',
    title: 'Morning & Evening by C.H. Spurgeon',
    category: 'Devotional',
    description:
      'Classic twice-daily devotional by the "Prince of Preachers." Deep, rich, and saturated in Scripture. Free to read online.',
    externalUrl: 'https://www.ccel.org/ccel/spurgeon/moreve.html',
    provider: 'Christian Classics Ethereal Library',
    format: 'External Link',
  },
  {
    id: 'youversion-devotionals',
    title: 'YouVersion Bible App Devotionals',
    category: 'Devotional',
    description:
      'Hundreds of guided devotional plans on topics like prayer, faith, and spiritual growth. Syncs across devices and available offline.',
    externalUrl: 'https://www.bible.com/reading-plans',
    provider: 'YouVersion / Life.Church',
    format: 'App Plan',
  },

  // ── Study Guides ─────────────────────────────────────────────
  {
    id: 'precept-ministries',
    title: 'Inductive Bible Study Method Guide',
    category: 'Study Guide',
    description:
      'Comprehensive guide to the Inductive Bible Study method — observe, interpret, apply. Ideal for the Scripture Exegesis Intensive track.',
    externalUrl: 'https://www.precept.org/study/inductive-bible-study/',
    provider: 'Precept Ministries International',
    format: 'External Link',
  },
  {
    id: 'blue-letter-bible',
    title: 'Blue Letter Bible — Study Tools',
    category: 'Study Guide',
    description:
      'Free online tool for word studies, concordances, commentaries, and interlinear Scripture. Excellent for hermeneutics and exegesis.',
    externalUrl: 'https://www.blueletterbible.org/',
    provider: 'Blue Letter Bible',
    format: 'External Link',
  },
  {
    id: 'discipleship-library',
    title: 'The Navigators — Discipleship Tools',
    category: 'Study Guide',
    description:
      'Practical tools for personal discipleship, including the Wheel illustration, topical memory system, and one-on-one mentorship guides.',
    externalUrl: 'https://www.navigators.org/resource-library/',
    provider: 'The Navigators',
    format: 'External Link',
  },

  // ── Audio / Video ─────────────────────────────────────────────
  {
    id: 'tim-keller-sermons',
    title: 'Tim Keller Sermon Archive',
    category: 'Audio / Video',
    description:
      'Hundreds of free sermons on the Gospel, discipleship, suffering, and cultural engagement from one of the most influential preachers of our generation.',
    externalUrl: 'https://gospelinlife.com/downloads/sermons/',
    provider: 'Gospel in Life / Redeemer City to City',
    format: 'Video',
  },
  {
    id: 'desiringgod-messages',
    title: 'Desiring God — Messages & Articles',
    category: 'Audio / Video',
    description:
      'Thousands of free articles, sermons, and videos on Christian hedonism, Bible theology, and practical godliness from John Piper and others.',
    externalUrl: 'https://www.desiringgod.org/messages',
    provider: 'Desiring God Ministries',
    format: 'Video',
  },
  {
    id: 'africans-study-bible-video',
    title: 'Africa Study Bible — Contextual Resources',
    category: 'Audio / Video',
    description:
      'Video resources and articles from African theologians and pastors, applying Scripture to the African context and experience.',
    externalUrl: 'https://africastudybible.com/resources/',
    provider: 'Oasis International',
    format: 'External Link',
  },

  // ── Reading Plans ─────────────────────────────────────────────
  {
    id: 'bible-project-plan',
    title: 'The Bible Project — Read Scripture Plans',
    category: 'Reading Plan',
    description:
      'Beautifully animated overviews and reading plans that walk you through the entire Bible with theological depth and narrative context.',
    externalUrl: 'https://bibleproject.com/guides/',
    provider: 'BibleProject',
    format: 'App Plan',
  },
  {
    id: 'mcheyne-plan',
    title: 'Robert Murray M\'Cheyne Bible Reading Plan',
    category: 'Reading Plan',
    description:
      'The classic plan that takes you through the New Testament and Psalms twice, and the rest of the Old Testament once, in a year.',
    externalUrl: 'https://www.mcheyne.info/calendar.pdf',
    provider: 'Public Domain',
    format: 'PDF',
  },
  {
    id: 'chronological-plan',
    title: 'Chronological Bible Reading Plan',
    category: 'Reading Plan',
    description:
      'Read the Bible in the order events occurred — from Creation to Revelation. Helpful for understanding the grand narrative of Scripture.',
    externalUrl: 'https://www.bible.com/reading-plans/17290-chronological-bible-reading-plan',
    provider: 'YouVersion / Life.Church',
    format: 'App Plan',
  },
];

const categories = ['All', 'Devotional', 'Study Guide', 'Audio / Video', 'Reading Plan'];


const categoryColors = {
  Devotional:     'bg-accent text-primary',
  'Study Guide':  'bg-accent text-primary',
  'Audio / Video':'bg-accent text-primary',
  'Reading Plan': 'bg-accent text-primary',
};

const ResourceCard = ({ resource }) => (
  <div className="card flex flex-col group">
    <div className="p-6 flex flex-col flex-grow">
      {/* Top row: category + format */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[resource.category]}`}>
          {resource.category}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-gray-500 bg-cream px-2 py-1 rounded-full border border-gray-200">
          {resource.format}
        </span>
      </div>

      <h5 className="mb-2 leading-snug group-hover:text-secondary transition-colors">
        {resource.title}
      </h5>

      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
        {resource.provider}
      </p>

      <p className="text-neutral text-sm leading-relaxed flex-grow mb-5">
        {resource.description}
      </p>

      {/* External link CTA */}
      <a
        href={resource.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-teal border border-accent-dark w-full text-sm mt-auto group-hover:bg-secondary group-hover:text-white group-hover:border-secondary transition-all"
      >
        Open Resource
        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  </div>
);

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = resources.filter((r) => {
    const matchesCategory = activeCategory === 'All' || r.category === activeCategory;
    const matchesQuery =
      query.trim() === '' ||
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.provider.toLowerCase().includes(query.toLowerCase()) ||
      r.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-cream">

      {/* ── Hero ── */}
            <PageHero
        eyebrow="Resources"
        title="Resources"
        crumb="Resources"
        compact
        image="/images/community/bible-study-workshop.webp"
        lead="Hand-picked tools for study, devotion and growth."
      />

      {/* ── Filters ── */}
      <section className="sticky top-[108px] lg:top-[120px] z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="container-custom py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-white border-primary'
                      : 'bg-white text-neutral border-gray-200 hover:border-primary hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-64">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search resources..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary bg-cream"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Resource Grid ── */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Result count */}
          <p className="text-sm text-gray-500 mb-8">
            Showing <span className="font-semibold text-primary">{filtered.length}</span> resource{filtered.length !== 1 ? 's' : ''}
            {activeCategory !== 'All' && <> in <span className="font-semibold text-primary">{activeCategory}</span></>}
          </p>

          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-neutral font-semibold text-lg">No resources found</p>
              <p className="text-gray-600 text-[15px] mt-1">Try a different category or search term.</p>
              <button
                onClick={() => { setActiveCategory('All'); setQuery(''); }}
                className="btn btn-teal mt-4 text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Suggest a Resource ── */}
      <section className="bg-white border-t border-gray-200 section-padding">
        <div className="container-custom text-center max-w-xl mx-auto">
          <h3 className="mb-2">Know a Great Resource?</h3>
          <p className="text-neutral text-sm mb-6">
            Send us a devotional, study tool or reading plan that has helped you.
          </p>
          <a
            href="mailto:info@melchizedeckbeams.co.ke?subject=Resource Suggestion"
            className="btn btn-primary"
          >
            Suggest a Resource
          </a>
        </div>
      </section>

    </div>
  );
};

export default Resources;
