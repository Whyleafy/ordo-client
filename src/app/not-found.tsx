import Link from "next/link";

import type { NextPage } from "next";

const NotFound: NextPage = () => (
  <div>
    вы зашли не туда
    <Link href="/" style={{ fontSize: "40px" }}>
      Вернуться
    </Link>
  </div>
);

export default NotFound;
