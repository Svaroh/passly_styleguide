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

import getExtensionIframeAllowAttribute from "./getExtensionIframeAllowAttribute";

describe("getExtensionIframeAllowAttribute", () => {
  it("should delegate WebAuthn to the Chrome extension origin only", () => {
    expect(getExtensionIframeAllowAttribute("chrome-extension://abcdefghijklmnop/")).toBe(
      "publickey-credentials-get chrome-extension://abcdefghijklmnop; publickey-credentials-create chrome-extension://abcdefghijklmnop",
    );
  });

  it("should ignore the path of the extension url", () => {
    expect(getExtensionIframeAllowAttribute("moz-extension://1234-5678/webAccessibleResources/")).toBe(
      "publickey-credentials-get moz-extension://1234-5678; publickey-credentials-create moz-extension://1234-5678",
    );
  });

  it("should not delegate anything for missing or invalid urls", () => {
    expect(getExtensionIframeAllowAttribute(undefined)).toBeUndefined();
    expect(getExtensionIframeAllowAttribute("")).toBeUndefined();
    expect(getExtensionIframeAllowAttribute("not a url")).toBeUndefined();
  });
});
