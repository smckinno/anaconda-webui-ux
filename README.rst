Anaconda Web UI
===============

For your teammate
-----------------

This fork includes a browser-based installer prototype. To run and edit it on
macOS or Linux, install Git, Node.js 24, and Python 3, then run::

    git clone --branch codex/rhel-installation-wizard-prototype https://github.com/smckinno/anaconda-webui-ux.git
    cd anaconda-webui-ux
    npm install
    ./preview/start.sh

Open http://127.0.0.1:8765/ in a browser. Enter any nonempty numeric PIN to
continue, and press Ctrl+C in the terminal to stop the preview. On Windows,
use these commands in WSL. Repository access may be required to clone it.

The script builds the prototype and watches for changes; refresh the browser
after editing. Select **Reset preview** to restore the sample state. You can
give your AI coding agent this repository and ask it to read the next section
before making changes.

This is a simulation using sample data, not an operating system installer. It
does not authenticate the PIN or install an operating system.

For your AI agent
-----------------

The goal of this fork is an interactive browser prototype of the RHEL
installation wizard. Work on the prototype on the
``codex/rhel-installation-wizard-prototype`` branch. Check the current branch
and working tree before editing, and preserve any existing changes.

* ``preview/main.jsx`` contains the React wizard, sample data, and interactions.
* ``preview/preview.scss`` contains prototype styling; the UI uses PatternFly.
* ``preview/build.mjs`` bundles the preview into ignored ``preview/dist/``.
* ``preview/cockpit.js`` and ``preview/preview-network.html`` provide simulated
  Cockpit and network behavior. ``preview/index.html`` sets the preview's
  network restrictions.
* ``src/`` contains the broader Anaconda Web UI. Check whether a requested
  change targets the prototype or the production installer before editing it.

Install dependencies with ``npm install`` from the repository root. Build with
``node preview/build.mjs``, or use ``./preview/start.sh`` to build, watch, and
serve the prototype at http://127.0.0.1:8765/. Verify changes by building and
exercising the affected flow in a browser. Enter any nonempty numeric PIN to
start; refreshing returns to the PIN screen. See
`preview/README.md <preview/README.md>`_ for simulation details. Generated
``preview/dist/`` files are local build output; edit the source instead.

The prototype uses sample data and simulated installer behavior. Preserve that
boundary unless the teammate explicitly asks for a different implementation.

Upstream project information
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

For the upstream Anaconda Web UI project, get the code with::

    git clone https://github.com/rhinstaller/anaconda-webui.git
    cd anaconda-webui

Development instructions
~~~~~~~~~~~~~~~~~~~~~~~~

See `<HACKING.rst>`_ and `<test/README.rst>`_ for details about how to efficiently change the code,
run, and test it.

Automated release
~~~~~~~~~~~~~~~~~

The intention is that the only manual step for releasing a project is to create
a signed tag for the version number, which includes a summary of the noteworthy
changes::

    123

    - this new feature
    - fix bug #123

Pushing the release tag triggers the `release.yml <.github/workflows/release.yml>`_
`GitHub action <https://github.com/features/actions>`_ workflow. This creates the
official release tarball and publishes as upstream release to GitHub.

The Fedora and COPR releases are done with `Packit <https://packit.dev/>`_.
see the `packit.yaml <./packit.yaml>`_ control file.

Automated maintenance
~~~~~~~~~~~~~~~~~~~~~

It is important to keep your `NPM modules <./package.json>`_ up to date, to keep
up with security updates and bug fixes. This is done with dependabot, see the
`dependabot.yml <./.github/dependabot.yml>`_ control file.
Similarly, translations are refreshed every Tuesday evening (or manually) through the
`weblate-sync-po.yml <.github/workflows/weblate-sync-po.yml>`_ action.
Conversely, the PO template is uploaded to weblate every day through the
`weblate-sync-pot.yml <.github/workflows/weblate-sync-pot.yml>`_ action.
