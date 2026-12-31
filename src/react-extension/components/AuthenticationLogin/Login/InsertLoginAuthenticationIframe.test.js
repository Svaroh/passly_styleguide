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

import React from "react";
import { render } from "@testing-library/react";
import InsertLoginAuthenticationIframe from "./InsertLoginAuthenticationIframe";

describe("InsertLoginAuthenticationIframe", () => {
  // The port never answers so the test does not navigate the iframe to the extension url.
  const port = { request: jest.fn(() => new Promise(() => {})) };

  it("should delegate WebAuthn to the extension origin so fingerprint login can run in the iframe", () => {
    const { container } = render(
      <InsertLoginAuthenticationIframe port={port} browserExtensionUrl="chrome-extension://abcdefghijklmnop/" />,
    );

    const iframe = container.querySelector("#passbolt-iframe-login");
    expect(iframe.getAttribute("allow")).toBe(
      "publickey-credentials-get chrome-extension://abcdefghijklmnop; publickey-credentials-create chrome-extension://abcdefghijklmnop",
    );
    expect(port.request).toHaveBeenCalledWith("passbolt.port.generate-id", "Auth");
  });

  it("should not render an allow attribute without a browser extension url", () => {
    const { container } = render(<InsertLoginAuthenticationIframe port={port} />);

    expect(container.querySelector("#passbolt-iframe-login").hasAttribute("allow")).toBe(false);
  });
});
