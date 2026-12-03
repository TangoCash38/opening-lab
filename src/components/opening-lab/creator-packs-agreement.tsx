import { Link } from "@tanstack/react-router";
import { CREATOR_AGREEMENT_VERSION } from "@/lib/creator-packs-agreement";

export function CreatorPacksAgreement() {
  return (
    <article data-creator-agreement>
      <p className="creator-packs-kicker">Creator agreement</p>
      <h1 className="creator-packs-title">Creator agreement</h1>
      <p className="creator-packs-note" data-creator-solicitor>
        This agreement should be checked by a solicitor before creator learning packs open to the public. It is the working
        text for this private preview. Text dated {CREATOR_AGREEMENT_VERSION}.
      </p>
      <ul className="creator-packs-points">
        <li>
          <h2>Your share</h2>
          <p>
            You keep 70% of every sale. Opening Lab keeps 30%. The same split applies to every sale. There is no
            second rate.
          </p>
        </li>
        <li>
          <h2>Review and price</h2>
          <p>
            You set the price. Free keeps the learning pack open, or you choose an amount. Opening Lab reviews every learning pack and may adjust the price or the writing before anyone else can buy it. You can see your own as soon as you submit it.
          </p>
        </li>
        <li>
          <h2>Where sales happen</h2>
          <p>
            Players buy only on Opening Lab, on the website or later in the app. Do not put a website address, an
            outside checkout, or an affiliate or referral link in a learning pack, a name, or a comment.
          </p>
        </li>
        <li>
          <h2>Payouts</h2>
          <p>
            Website sales are paid through Stripe Connect. Stripe hosts the page where you add bank details. Opening
            Lab does not see or store those details. Your 70% is sent when the buyer pays.
          </p>
        </li>
        <li>
          <h2>App sales</h2>
          <p>
            Sales in the Google Play app, when that shop opens, are paid once a month from Opening Lab&apos;s Stripe
            account. They are not sent at the moment of sale.
          </p>
        </li>
        <li>
          <h2>Your content</h2>
          <p>
            Your Content means everything you submit: the learning pack name, description, lines, moves, comments,
            display name and bio.
          </p>
          <p>
            <strong>Ownership.</strong> You keep ownership of any copyright and other rights in Your Content. Chess
            moves and well-known opening lines are not owned by anyone, and nothing in this agreement stops anyone
            (including Opening Lab and other creators) from publishing the same moves with different words.
          </p>
          <p>
            <strong>Your promises.</strong> You promise that:
          </p>
          <p>
            (a) the comments, notes and other text are your own original work, or you have written permission from
            the owner to publish them on Opening Lab and to let us sell them;
          </p>
          <p>
            (b) you have not copied text, annotations, or a substantial part of the selection or order of lines from
            any book, course, database, video, website or other product (paid or free) unless you have that
            permission, and you will show us the permission if we ask;
          </p>
          <p>
            (c) Your Content does not break any law, or anyone&apos;s copyright, database right, trade mark,
            confidentiality or privacy, and is not defamatory, hateful, sexual, or aimed at harassing anyone;
          </p>
          <p>
            (d) Your Content does not include anyone else&apos;s personal information, other than the publicly known
            names of players and games;
          </p>
          <p>
            (e) you have checked the moves with care. If a line contains a move that is clearly wrong, or a comment
            that is clearly misleading, you will fix it promptly when we ask; and
          </p>
          <p>(f) you will tell us straight away if you learn that any of these promises is untrue.</p>
          <p>
            <strong>Licence to Opening Lab.</strong> You give Opening Lab a worldwide, non-exclusive licence, while
            your learning pack is on sale and afterwards for buyers who already bought it, for as long as Opening Lab
            still offers the service, to host, copy, display,
            format, translate, narrate (including with a synthetic voice), adapt for different screens and app
            versions, edit for accuracy or style, correct, promote and sell Your Content, and to let buyers use it
            on Opening Lab. You also allow us to show your display name, learning pack name and short extracts to
            promote Opening Lab and your learning pack. We may let our service providers (such as hosting and
            payment providers) process Your Content only to help us run Opening Lab. You are paid for this licence
            through your share of sales. No other fee is due.
          </p>
          <p>
            <strong>Moral rights.</strong> You agree that we may make the changes described under Review and price
            and in this clause, including edits for accuracy or style, without that being a breach of your moral rights.
            We will always credit you by your display name on a live learning pack, unless you ask us not to.
          </p>
          <p>
            <strong>Corrections.</strong> If we, or a buyer through us, suggest a correction to your learning pack
            and you accept it, or we make one under Review and price, the corrected learning pack is covered by the
            licence in this clause.
          </p>
        </li>
        <li>
          <h2>Sending back and removing learning packs</h2>
          <p>
            We may send a learning pack back for changes, refuse to publish it, or remove a live learning pack if we
            reasonably believe that it breaks this agreement, our Terms of Use or the law, that it has a significant
            number of errors, that someone has made a credible complaint that it infringes their rights, or that it
            is not suitable for Opening Lab. We will tell you the reason, by email or on your dashboard, unless the
            law stops us. Unless the matter is urgent (for example, unlawful content or a credible rights complaint),
            we will give you at least 15 days&apos; notice before we remove a live learning pack, and the chance to
            fix the problem.
          </p>
          <p>
            You can withdraw your learning pack from sale at any time by emailing{" "}
            <a href="mailto:support@openinglab.co.uk">support@openinglab.co.uk</a>. Withdrawal stops new sales.
            Buyers who already bought the learning pack keep access to it under the licence in Your content.
          </p>
        </li>
        <li>
          <h2>Complaints about learning packs</h2>
          <p>
            If you think a learning pack copies your work or is unlawful, email{" "}
            <a href="mailto:support@openinglab.co.uk">support@openinglab.co.uk</a> with the learning pack name, what
            you think was copied (with a link or page reference) and your contact details. We will review it, may
            hide the learning pack while we do, and will tell the creator. The creator may reply with evidence of
            permission or originality. We will decide whether to restore or remove the learning pack and tell both
            sides.
          </p>
        </li>
        <li>
          <h2>Your responsibility for claims</h2>
          <p>
            You will cover Opening Lab&apos;s reasonable losses, costs (including reasonable legal costs) and refunds
            that arise because Your Content breaks any of your promises under Your content, or because you break
            the Where sales happen section. We will tell you promptly about any claim, let you comment on how it is handled, and
            not settle it in a way that admits fault on your behalf without talking to you first. We may deduct
            amounts due under this clause from money we owe you.
          </p>
        </li>
        <li>
          <h2>Refunds</h2>
          <p>
            If a buyer is refunded, your share of that refund is reversed. A full refund removes the buyer&apos;s
            access to the learning pack.
          </p>
        </li>
        <li>
          <h2>Tax</h2>
          <p>Tax on your share is your responsibility. Opening Lab does not withhold tax for you.</p>
        </li>
        <li>
          <h2>If Opening Lab closes</h2>
          <p>
            Opening Lab may suspend, change, or close creator learning packs, the website, or the app at any time and
            for any reason. That includes removal from an app store, or Opening Lab ceasing to trade.
          </p>
          <p>
            If we do, we owe you nothing further, except your share of completed sales that has not been refunded. We
            do not have to keep hosting your learning packs, return them, export them, or deliver the content.
          </p>
          <p>
            You keep your own copyright and other rights in Your Content. Keep your own copies. The licence in Your
            content ends when we close creator learning packs, the website, or the app. While we still offer the
            service, buyers who already bought a learning pack keep the access described in Your content.
          </p>
          <p>
            Nothing in this clause limits liability for fraud, or for death or personal injury caused by negligence,
            or any other liability the law does not allow us to limit.
          </p>
        </li>
      </ul>
      <p className="creator-packs-note">
        <Link to="/creator-packs/editor">Back to the learning pack editor</Link>
      </p>
    </article>
  );
}
