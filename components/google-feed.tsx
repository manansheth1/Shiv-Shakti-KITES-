import { shop } from '@/lib/shop-info';
import type { PlaceReviews, Post } from '@/lib/google';

export function GoogleFeed({ place, posts }: { place: PlaceReviews | null; posts: Post[] }) {
  return (
    <section className="wrap google-feed">
      <h2>Reviews and updates from Google</h2>
      {place?.reviews?.length ? (
        <>
          <p><b>{place.rating} ★</b> from {place.userRatingCount} ratings on Google Maps</p>
          <p className="muted small">Reviews from Google Maps, ordered by relevance. Google does not verify reviews but removes fake content when it finds it.</p>
          <div className="feed-grid">
            {place.reviews.map((r, i) => (
              <article className="admin-tile" key={i}>
                <div className="reviewer">
                  {r.authorAttribution?.photoUri && <img src={r.authorAttribution.photoUri} alt="" width={36} height={36} referrerPolicy="no-referrer" />}
                  <a href={r.authorAttribution?.uri} target="_blank" rel="noreferrer">{r.authorAttribution?.displayName}</a>
                </div>
                <b aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</b>
                <p>{r.text?.text}</p>
                <small>{r.relativePublishTimeDescription}</small>
                <small><a href={r.googleMapsUri} target="_blank" rel="noreferrer">View on Google Maps</a>{r.flagContentUri && <> · <a href={r.flagContentUri} target="_blank" rel="noreferrer">Report</a></>}</small>
              </article>
            ))}
          </div>
        </>
      ) : <p className="muted">See our customer reviews and latest news on our Google profile.</p>}
      {posts.length > 0 && (
        <>
          <h3>Latest updates</h3>
          <div className="feed-grid">
            {posts.map(p => (
              <article className="admin-tile" key={p.name}>
                {p.media?.[0]?.mediaFormat === 'PHOTO' && <img src={p.media[0].googleUrl} alt="" />}
                <p>{p.summary}</p>
                <small>{p.createTime && new Date(p.createTime).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })}</small>
                {p.searchUrl && <a className="text-link" href={p.searchUrl} target="_blank" rel="noreferrer">View post ↗</a>}
              </article>
            ))}
          </div>
        </>
      )}
      <a className="btn-secondary" href={shop.mapUrl} target="_blank" rel="noreferrer">Open our Google profile ↗</a>
    </section>
  );
}
