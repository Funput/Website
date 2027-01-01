import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { BLOG_COPY } from '../src/lib/blog-copy.ts';
import { readPosts } from './blog.mjs';

// Run against the production build. The migration fixtures use placeholder English posts.
const posts = readPosts('src/content/blog');
for (const locale of ['vi', 'en']) {
  test(`blog demos render in ${locale}`, () => {
    const copy = BLOG_COPY[locale];
    const page = (key, ...labels) => {
      const post = posts.find((p) => p.key === key && p.locale === locale && !p.draft);
      assert.ok(post, `Missing ${locale} edition of ${key}`);
      const prefix = locale === 'vi' ? 'dist' : 'dist/en';
      const html = readFileSync(`${prefix}/blog/${post.slug}/index.html`, 'utf8');
      for (const label of labels) {
        assert.ok(html.includes(label), `${post.slug} missing ${label}`);
      }
      return html;
    };

    const vni = page(
      'cach-go-vni',
      copy.vniGuide.label,
      copy.vniExercise.check,
      copy.vniExercise.answer,
    );
    const exercises = vni.match(/<vni-exercise\b[\s\S]*?<\/vni-exercise>/g) ?? [];
    assert.equal(exercises.length, 10);
    for (const exercise of exercises) {
      const target = exercise.match(/class="exercise-target"[^>]*>([^<]+)</)?.[1];
      assert.ok(target, 'Missing exercise target');
      assert.ok(exercise.includes(`data-correct="${copy.vniExercise.correct(target)}"`));
      assert.ok(exercise.includes(`data-retry="${copy.vniExercise.retry}"`));
      assert.ok(exercise.includes(`data-empty="${copy.vniExercise.empty}"`));
    }

    const success = `data-success="${copy.typing.match}"`;
    const ubuntu = page(
      'cai-bo-go-tieng-viet-ubuntu',
      copy.ubuntuCover.label,
      copy.ubuntuSession.wayland,
      copy.terminal.button,
      success,
    );
    const terminals = ubuntu.match(/<ubuntu-terminal\b[^>]*>/g) ?? [];
    assert.equal(terminals.length, 7);
    for (const terminal of terminals) {
      assert.ok(terminal.includes(`data-copied="${copy.terminal.copied}"`));
      assert.ok(terminal.includes(`data-manual="${copy.terminal.manual}"`));
    }
    page('khong-go-duoc-tieng-viet-ubuntu', copy.typing.input, success);
    page('go-xen-tieng-viet-va-tieng-anh', copy.restore.off, copy.restore.on, 'tẽt');
    page('go-tat-tieng-viet-funput', copy.shortcut.label, 'Cảm ơn bạn!');
    page('goi-y-tu-tieng-viet', copy.suggestion.label, copy.suggestion.nextLabel);
    page('dat-dau-kieu-cu-kieu-moi', copy.tone.label, copy.tone.keysLabel);
    page('tu-sua-loi-go-nham-phim', copy.typo.label, copy.typo.barLabel);
    page('giao-dien-moi-funput-windows', `aria-label="${copy.windows.open('')}`);
    const recap = page('funput-2026-recap', copy.recap.next, 'href="#anh-2"');
    for (let chapter = 1; chapter <= 8; chapter++) {
      assert.ok(recap.includes(`aria-label="${copy.recap.zoom(chapter, '')}`));
    }
    page('chao-nam-moi-2027', copy.newYear.label, `>${copy.newYear.wish}<`);
  });
}
