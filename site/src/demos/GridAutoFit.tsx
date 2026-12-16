import { Grid } from "@luarakelly/intrinsic-ui";

// minColumnWidth = repeat(auto-fit, minmax(8rem, 1fr)):
// as many columns as fit, each at least 8rem.
export default function GridAutoFit() {
  return (
    <Grid minColumnWidth="8rem" gap="3">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="box">{i + 1}</div>
      ))}
    </Grid>
  );
}
