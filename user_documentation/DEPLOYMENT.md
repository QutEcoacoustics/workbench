# User documentation deployment

Generic content, layouts, and assets are maintained in this repository as the
`user_documentation` Hugo theme. Each instance repository stores a matching
`user_documentation/` Hugo site that uses this theme, keeps instance overrides
in `user_documentation/config.yaml`, and calls the reusable
[`publish-user-documentation.yml`](../.github/workflows/publish-user-documentation.yml)
workflow. The publishing job sparse-checks out only `user_documentation/` from
both repositories, so instance landing-site content and Git LFS assets are not
downloaded.

## Repository flow

1. `baw-private` updates managed values in each instance override from
   `Configuration/*/about.yml`.
2. A change to an instance repository's Hugo configuration or overlay paths
   publishes its documentation with its own Netlify site credentials.
3. A push to `user_documentation/` on the `workbench` `main` branch dispatches the
   same workflow in all three instance repositories.

The A2O repository also contains the `acousticobservatory.org` landing site.
User documentation uses a separate Netlify site and does not publish to that
landing site's output.

Instance-owned `content/`, `assets/`, `layouts/`, and `static/` paths override
the theme. These paths are relative to the instance repository's
`user_documentation/` directory. For example, put a logo at
`user_documentation/static/images/logo.svg` and keep this instance-only
parameter in `user_documentation/config.yaml`:

```yaml
params:
  logo: /images/logo.svg
```

Ansible only updates the managed theme, domain, brand, API, and colour lines.
Other parameters, comments, formatting, and instance-specific assets remain
under the instance repository's control. The `user_documentation/config.yaml`
file is output from the Ansible play; do not create it by hand.

## Netlify target and GitHub secrets

Set `with.netlify_site_id` in the instance workflow to its documentation site
ID. The ID identifies the deploy target; it is not a credential. The publisher
also accepts the former Site ID secret for callers that have not yet migrated.
Without either value, the job stops before deployment; it does not provision a
site. After deployment, use the printed site ID to
configure the custom domain from that instance's `workbench_docs_domain` value.

Set `NETLIFY_AUTH_TOKEN` as a secret on each instance repository. Use a Netlify
personal access token with access to the documentation site.

Set `USER_DOCUMENTATION_DISPATCH_TOKEN` on `workbench`. Use a fine-grained
personal access token with **Contents: Read and write** access to:

- `QutEcoacoustics/staging.ecosounds.org`
- `QutEcoacoustics/ecosounds.org`
- `QutEcoacoustics/data.acousticobservatory.org`

The token is used only for the repository dispatch API. If it or a Netlify
secret is missing, the corresponding workflow fails rather than deploying an
incomplete site.

## Generate instance overrides

From `baw-private`, initialize the instance repositories:

```bash
git submodule update --init --recursive
```

Then run the generation play from `Ansible`:

```bash
ansible-playbook \
  -i ../Configuration/QUT_Staging/inventory.yml \
  deploy.yml \
  --tags user_documentation \
  --skip-tags always \
  -e "ansible_remote_tmp={{ inventory_dir }}/.ansible_tmp"
```

Repeat the command with `QUT_Ecosounds` and `QUT_A2O`. Do not create or edit
these config files manually: the play creates
`user_documentation/config.yaml`, updates only its managed lines, and commits the
file when those values change. Push the three instance-repository commits, then
commit and push their updated submodule pointers in `baw-private`.

The `ansible_remote_tmp` override keeps module writes on the repository
filesystem when the checkout is under a mounted path such as `/mnt/f`.

## Manual deployment

Use **Actions** > **Publish user documentation** > **Run workflow** in an
instance repository to redeploy that instance. The workflow prints the Netlify
site ID in both its log and job summary; use that ID to bind the documentation
domain manually in Netlify. In `workbench`, the trigger workflow can be run
manually to redeploy all instances.
