/**
 * Passly ~ Open source password manager for teams
 * Copyright (c) Svaroh
 *
 * Licensed under GNU Affero General Public License version 3 of the or any later version.
 * For full copyright and license information, please see the LICENSE.txt
 * Redistributions of files must retain the above copyright notice.
 *
 * @copyright     Copyright (c) Svaroh
 * @license       https://opensource.org/licenses/AGPL-3.0 AGPL License
 * @link          https://passly.svaroh.net Passly
 * @since         6.1.7
 */

/**
 * Permissions Policy features delegated to the extension frames embedded in Passly pages.
 * Without them, Chromium rejects any WebAuthn call from a cross-origin iframe with
 * "The 'publickey-credentials-get' feature is not enabled in this document", so
 * fingerprint (Touch ID) login could only be relayed to the HTTPS page, which cannot
 * use credentials bound to the extension origin.
 */
export const EXTENSION_IFRAME_DELEGATED_FEATURES = ["publickey-credentials-get", "publickey-credentials-create"];

/**
 * Build the iframe `allow` attribute granting WebAuthn to the browser extension origin only.
 * The origin is built from protocol and host because `URL.origin` is "null" for
 * non-special schemes such as chrome-extension: outside of Chromium.
 * @param {string} browserExtensionUrl The browser extension url, e.g. "chrome-extension://<id>/".
 * @returns {string|undefined} The attribute value, or undefined when the url is not usable.
 */
export default function getExtensionIframeAllowAttribute(browserExtensionUrl) {
  let url;
  try {
    url = new URL(browserExtensionUrl);
  } catch {
    return undefined;
  }
  if (!url.protocol || !url.host) {
    return undefined;
  }
  const origin = `${url.protocol}//${url.host}`;
  return EXTENSION_IFRAME_DELEGATED_FEATURES.map((feature) => `${feature} ${origin}`).join("; ");
}
