import React, { useState } from 'react';
import { TextField, Button, Grid, Card, CardContent, Typography } from '@mui/material';
import axios from 'axios';
import Log from 'logging-middleware/web';

const BACKEND = import.meta.env.VITE_BACKEND_URL;
const TOKEN = import.meta.env.VITE_TOKEN;

export default function Shorten() {
  const [inputs, setInputs] = useState(Array.from({length:5}, ()=>({url:'', validity:'', shortcode:'', result:null})));
  const [loading, setLoading] = useState(false);

  function handleChange(i, field, value){
    const copy = [...inputs];
    copy[i][field] = value;
    setInputs(copy);
  }

  async function handleSubmit(e){
    e.preventDefault();
    setLoading(true);
    const tokenForLog = TOKEN;
    for(let i=0;i<inputs.length;i++){
      const item = inputs[i];
      if(!item.url) continue;
      // client-side validation
      try { new URL(item.url); } catch (err) {
        await Log('frontend','error','component',`Invalid URL input: ${item.url}`, tokenForLog);
        setLoading(false); return alert('One of the URLs is invalid: ' + item.url);
      }
      const payload = { url: item.url };
      if(item.validity) payload.validity = Number(item.validity);
      if(item.shortcode) payload.shortcode = item.shortcode;
      try {
        const res = await axios.post(`${BACKEND}/shorturls`, payload);
        copyResult(i, { shortLink: res.data.shortLink, expiry: res.data.expiry });
        await Log('frontend','info','component',`Created ${res.data.shortLink}`, tokenForLog);
      } catch (err) {
        await Log('frontend','error','component',`Create failed: ${err?.response?.data?.error || err.message}`, tokenForLog);
        copyResult(i, { error: err?.response?.data?.error || err.message });
      }
    }
    setLoading(false);
  }

  function copyResult(i, data){
    const copy = [...inputs];
    copy[i].result = data;
    setInputs(copy);
  }

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        {inputs.map((it, idx) => (
          <Grid item xs={12} key={idx}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">URL #{idx+1}</Typography>
                <TextField label="Original URL" fullWidth value={it.url} onChange={e=>handleChange(idx,'url',e.target.value)} sx={{my:1}} />
                <TextField label="Validity (minutes)" value={it.validity} onChange={e=>handleChange(idx,'validity',e.target.value)} sx={{mr:1, width:200}} />
                <TextField label="Custom shortcode (optional)" value={it.shortcode} onChange={e=>handleChange(idx,'shortcode',e.target.value)} sx={{mr:1, width:300}} />
                <div style={{marginTop:12}}>
                  <Button variant="contained" type="submit" disabled={loading}>Create</Button>
                  {it.result && it.result.shortLink && (<a href={it.result.shortLink} target="_blank" rel="noreferrer" style={{marginLeft:12}}>Open</a>)}
                  {it.result && it.result.error && (<Typography color="error">{it.result.error}</Typography>)}
                </div>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </form>
  );
}
