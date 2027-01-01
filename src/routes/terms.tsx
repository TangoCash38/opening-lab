import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/opening-lab/legal-page";

export const Route = createFileRoute("/terms")({
  component: Terms,
});

function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="1 January 2027">
      <p>
        These terms cover your use of Opening Lab, a strict chess opening
        trainer.
      </p>

      <LegalSection title="The product">
        <p>
          Opening Lab helps you memorise set opening lines. You play only the
          book move for the line you chose. Practice uses a green hint. Test
          has none. When the book line ends, you reset or pick another line.
          It is not rated play, not an online chess game against other
          people, and not a puzzle or social site.
        </p>
        <p>
          Some packs include Professor Potato Pie, a narrated coach. Professor Potato Pie is a character, not a real professor or titled player. The narration voice is AI-generated.
        </p>
      </LegalSection>

      <LegalSection title="The catalog">
        <p>
          Thirteen opening drill packs are live on Opening Lab. The full
          Italian Game for White pack (all 10 lines), Square Memory, and
          Position Recall Training are free to play without buying. The other
          twelve live packs are locked until purchased as a one-time purchase at
          the price shown (£1.99 UK per pack). Buy all packs for £10.99 (UK) is
          a one-time purchase: it unlocks every drill pack available
          now and any future drill packs we add later. Packs that are not yet
          available show Coming soon until they relaunch. If you already own a
          pack, it stays unlocked. Prices include VAT where it applies.
        </p>
        <p>
          When a pack is offered in the Opening Lab app from Google Play, it
          is a one-time purchase via Google Play Billing. When a pack is offered
          on the website, it is a one-time purchase via Stripe. There is
          no Lab+ subscription.
        </p>
        <p>
          Creator learning packs are separate from the packs above. They are
          described under Creator learning packs.
        </p>
      </LegalSection>

      <LegalSection title="Buy all packs" id="buy-all-packs">
        <p>
          Buy all packs for £10.99 (UK) is a one-time purchase (Google Play
          Billing in the Play app, or Stripe on the website). It is not a
          subscription.
        </p>
        <p>
          What you get: a personal licence to use, on your account, every
          drill pack available at the time of purchase, and any future drill
          packs we add later, for as long as we keep Opening Lab available to
          you. Lessons and creator learning packs are not included.
        </p>
        <p>
          We will keep that access available for at least 12 months from the
          purchase date. That is a minimum, not a limit on how long we may
          keep it available.
        </p>
        <p>
          If we close Opening Lab, or the Google Play app is removed and we
          cannot restore it, the section If Opening Lab closes below explains
          the notice we will give and how refunds work.
        </p>
        <p>
          Buy all does not change the 14-day cooling-off rules below. Nothing
          in these terms takes away your rights as a UK consumer.
        </p>
      </LegalSection>

      <LegalSection title="Who makes Opening Lab">
        <p>
          Opening Lab is built by a hobbyist developer with a strong interest
          in chess and software. We take care with the lines we publish, but
          Opening Lab is an educational trainer, not a guarantee of
          master-level or error-free opening theory.
        </p>
      </LegalSection>

      <LegalSection title="Opening content">
        <p>
          Some lines may contain mistakes or may not match every book or
          engine source. We reserve the right that opening content can include
          errors even when we have taken reasonable care. Nothing in this
          section takes away your rights as a UK consumer.
        </p>
      </LegalSection>

      <LegalSection title="Wrong book moves">
        <p>
          Only the book move for the line you chose counts in the trainer. If
          you think a rejected move is a real book move, or that a published
          line is wrong, report it in the app (Wrong move?) or email{" "}
          <a href="mailto:support@openinglab.co.uk" className="text-accent">
            support@openinglab.co.uk
          </a>.
        </p>
        <p>
          We will check it. If we agree the published line or rejection is
          wrong, we will fix it, refund that pack purchase (or an equivalent
          credit if you unlocked it through Buy all), and thank you for
          helping improve Opening Lab. We decide whether the move or line is
          wrong for this product.
        </p>
        <p>
          For Google Play purchases, any cash refund still follows Google
          Play’s refund process where Google must issue it; we will help with
          that when we agree the content was wrong.
        </p>
      </LegalSection>

      <LegalSection title="Your account">
        <p>
          Your account is for you. You may stay signed in on up to two
          devices at once. Do not share your email or password. If you sign
          in on a third device, we sign the oldest one out. Packs you buy
          stay on your account. Training progress stays on each device, so
          it does not move when you sign in somewhere else.
        </p>
      </LegalSection>

      <LegalSection title="Payments and refunds">
        <p>
          Website purchases are charged by Stripe. For website purchases, the
          UK cooling-off rules below apply.
        </p>
        <p>
          Play app purchases are charged by Google. Refunds and cancellations
          for Google Play purchases are handled under Google Play’s refund
          rules. Deleting your Opening Lab account does not by itself refund a
          Google Play purchase.
        </p>
        <p>
          Pack unlocks stay on your Opening Lab account so you can use them
          when signed in on the website or in the app, subject to these terms.
        </p>
      </LegalSection>

      <LegalSection title="Cooling-off (UK)">
        <p>
          You have 14 days to cancel a digital purchase if you have not used
          the digital content. Once you start training a paid line, that
          14-day right ends for that purchase. For purchases made through
          Google Play, Google’s refund process applies.
        </p>
        <p>
          For a paid creator learning pack bought on the website, you confirm
          before payment that you want access straight away. Once that
          learning pack is unlocked, your 14-day right to cancel that purchase
          ends. The details are under Creator learning packs.
        </p>
      </LegalSection>

      <LegalSection title="Creator learning packs" id="creator-learning-packs">
        <p>
          Creator learning packs are written by independent creators and
          reviewed by Opening Lab before they go on sale. Opening Lab is the seller.
          You buy the learning pack from Opening Lab, and Opening Lab
          is responsible to you for that purchase under UK consumer law. The
          name shown for the creator is a display name.
        </p>
        <p>
          The price is the amount shown on the learning pack page, including
          VAT where it applies. On the website, a paid creator learning pack
          is a one-time purchase through Stripe. It is separate from Opening
          Lab&apos;s own drill packs, and Buy all packs does not include
          creator learning packs. Purchases in the Opening Lab app on Google
          Play, when creator learning packs are sold there, use Google Play
          Billing and follow Google&apos;s refund process.
        </p>
        <p>
          Before you pay on the website, you confirm that you want access
          straight away and that you lose your 14-day right to cancel once
          the learning pack is unlocked. You can ask for a refund where the
          law requires it, where a published line is wrong, or where a refund
          is otherwise fair. A full refund ends your access to that learning
          pack. A partial refund leaves your access in place. The Wrong book
          moves section applies to creator learning packs as well as to
          Opening Lab&apos;s own packs.
        </p>
        <p>
          If the creator withdraws a learning pack, or Opening Lab removes it
          from sale, new buyers cannot purchase it. While Opening Lab still
          offers the service, buyers who already bought it keep access.
        </p>
        <p>
          A purchase gives you access for as long as Opening Lab offers the
          service. Where we can, we will give you reasonable notice before we
          close the service or take that access away. You do not own the
          learning pack, and we do not give you a file to download or keep.
        </p>
        <p>
          If we take away your access to a learning pack you bought, or we
          close the service, within 30 days of your purchase, you can ask us
          for a refund of the price you paid. After those 30 days, that closure
          or removal does not by itself give you a further refund. Nothing in
          this section takes away your rights as a UK consumer. Those rights
          include a remedy where the learning pack is faulty or not as
          described, and the cooling-off rules where they still apply.
        </p>
      </LegalSection>

      <LegalSection title="Google Play">
        <p>
          The Opening Lab app from Google Play is the same trainer as the
          website. In the Play app, individual packs and Buy all packs are
          sold as one-time in-app purchases via Google Play Billing. There is
          no Lab+ subscription. Website purchases use Stripe.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may add, change, or remove packs and lines. Training progress
          stays on your device unless you clear it.
        </p>
        <p>
          A purchase gives you a personal licence to use what you bought for
          as long as we keep Opening Lab available to you. It does not make
          you the owner of the lines, and we do not give you a file to
          download.
        </p>
      </LegalSection>

      <LegalSection title="If Opening Lab closes" id="if-opening-lab-closes">
        <p>
          We plan to keep Opening Lab running. We may stop offering the website
          or the Google Play app if we can no longer maintain it, if we decide
          to retire it or replace it, if Google removes the app and we cannot
          restore it, or if the law requires it.
        </p>
        <p>
          If we decide to close, we will give you at least 60 days&apos; notice
          by email to the address on your account, and by a notice in the app
          and on the website. Where we can, we will keep your paid packs
          working during that notice period. If the app is removed from Google
          Play without warning, or we cannot give the full notice because of a
          legal or security requirement, we will tell you as soon as we
          reasonably can, and keep access available for the same period if we
          can.
        </p>
        <p>
          If only the Google Play app is withdrawn and the website remains
          available, your paid packs will still work on the website when you
          sign in, at no extra cost. If we provide a replacement service, we
          will move your unlocks to it at no extra cost. Otherwise, your
          access ends on the closing date given in our notice. We will stop
          selling affected packs when we announce the closure.
        </p>
        <p>
          If we close within 12 months of a pack or Buy all purchase, you can
          ask us for a full refund of what you paid for it. If we close later,
          we will offer a partial refund or credit where that is fair, taking
          into account how long you have had access. No refund is due under
          this section if you keep equivalent access through the website or a
          replacement service, without affecting your other rights.
        </p>
        <p>
          Our closure notice will explain how to request a refund, or you can
          email support@openinglab.co.uk. We will refund website purchases
          through Stripe to the original payment method within 14 days of the
          closing date or of receiving your request, whichever is later. A
          full refund ends your access to the refunded purchase.
        </p>
        <p>
          For purchases made through Google Play, refunds are handled through
          Google Play where Google issues them, and we will help with that.
          You can contact Google Play or email us. If Google has already
          refunded a purchase, we will not refund it again.
        </p>
        <p>
          Creator learning packs follow the rule in Creator learning packs,
          including a refund when access ends within 30 days of purchase.
          Nothing in this section takes away your rights as a UK consumer,
          including your rights if digital content is not of satisfactory
          quality, not fit for purpose, or not as described.
        </p>
      </LegalSection>

      <LegalSection title="No rated play">
        <p>
          Opening Lab does not offer rated games, rankings, or online play
          against other people.
        </p>
      </LegalSection>

      <LegalSection title="Our responsibility">
        <p>
          Nothing here takes away your rights as a UK consumer. We are
          responsible for providing the service with reasonable care. We are
          not responsible for losses we could not reasonably have expected, or
          for problems caused by your device, your internet, or a payment
          provider. If something goes wrong that is our fault, the most we
          will pay is the amount you paid us for Opening Lab in the 12 months
          before the claim (or a reasonable amount if you paid nothing). We do
          not limit liability for death or personal injury caused by our
          negligence, or for fraud.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions:{" "}
          <a href="mailto:support@openinglab.co.uk" className="text-accent">
            support@openinglab.co.uk
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
