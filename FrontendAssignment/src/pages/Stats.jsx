import React, { useEffect, useState } from 'react';
import { List, ListItem, ListItemText, Button, Typography, Card, CardContent } from '@mui/material';
import axios from 'axios';
import Log from 'logging-middleware/web';
const BACKEND = import.meta.env.VITE_BACKEND_URL;
const TOKEN = import.meta.env.VITE_TOKEN;

export default function Stats(){
  const [items, setItems] = useState([]);
  const [detail, setDetail] = useState(null);

  useEffect(()=>{ fetchList(); }, []);

  async function fetchList(){
    try {
      const res = await axios.get(`${BACKEND}/shorturls`);
      setItems(res.data);
      await Log('frontend','info','component','Fetched list', TOKEN);
    } catch(err){
      await Log('frontend','error','component','Fetch list failed', TOKEN);
    }
  }

  async function view(code){
    try {
      const res = await axios.get(`${BACKEND}/shorturls/${code}`);
      setDetail(res.data);
      await Log('frontend','info','component',`Viewed stats ${code}`, TOKEN);
    } catch(err){
      await Log('frontend','error','component',`View stats failed ${code}`, TOKEN);
      alert('Error fetching stats');
    }
  }

  return (
    <div>
      <Typography variant="h5" sx={{mb:2}}>Shortened URLs</Typography>
      <List>
        {items.map(it=>(
          <ListItem key={it.shortcode} secondaryAction={<Button onClick={()=>view(it.shortcode)}>View</Button>}>
            <ListItemText primary={it.shortcode} secondary={`${it.originalUrl} — clicks: ${it.totalClicks}`} />
          </ListItem>
        ))}
      </List>
      {detail && (
        <Card sx={{mt:2}}>
          <CardContent>
            <Typography variant="h6">Details for {detail.originalUrl}</Typography>
            <Typography>Created: {new Date(detail.createdAt).toLocaleString()}</Typography>
            <Typography>Expiry: {new Date(detail.expiry).toLocaleString()}</Typography>
            <Typography>Total clicks: {detail.totalClicks}</Typography>
            <Typography sx={{mt:1}}>Clicks:</Typography>
            {detail.clicks.map((c, i)=>(
              <div key={i} style={{borderTop:'1px solid #eee', paddingTop:8, marginTop:8}}>
                <div>Time: {new Date(c.timestamp).toLocaleString()}</div>
                <div>Referrer: {c.referrer}</div>
                <div>Location: {c.location}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
