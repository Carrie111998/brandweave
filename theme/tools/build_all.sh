#!/bin/bash
set -e
S=/tmp/claude-0/-home-user-brandweave/22f7d1cb-0249-518a-9daa-0b3a07b2abb6/scratchpad
cd $S && python3 -I tools/build_site.py
python3 -I tools/content.py deploy3 >/dev/null
python3 -I tools/globalize.py deploy3
python3 -I tools/svc_images.py deploy3
python3 -I tools/testimonial_logos.py deploy3
python3 -I tools/svc_common.py deploy3
python3 -I tools/process.py deploy3
python3 -I tools/remove_sections.py deploy3
python3 -I tools/about_card.py deploy3
python3 -I tools/approach.py deploy3
python3 -I tools/hero_button.py deploy3
cd cmsb && python3 -I build_cms.py
mkdir -p ../deploy3/media && cp media/* ../deploy3/media/
python3 -I gen_pages.py
cd .. && python3 -I tools/finish_site.py
cp tools/range.php deploy3/cms/range.php
python3 -I tools/portal_labels.py deploy3
python3 -I tools/gen_service_pages.py deploy3
python3 -I tools/gen_contact.py deploy3
python3 -I tools/post_services.py deploy3
python3 -I tools/decountry.py deploy3
python3 -I tools/footer.py deploy3
python3 -I tools/cms_defaults.py deploy3
python3 -I tools/install_cms.py deploy3
python3 -I tools/gen_blog_templates.py deploy3
python3 -I tools/install_portal.py deploy3
python3 -I tools/cachebust.py deploy3
echo BUILD OK
